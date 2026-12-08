#!/usr/bin/env python3
"""Check the N Prime applications catalogue (src/content/primeapps/*.yaml).

- every entry has the required fields and a known status;
- every number listed under `primes` really is prime (Lucas-Lehmer for Mersenne numbers, otherwise Miller-Rabin with
  12 fixed and 20 random bases: a composite passes with chance below 4^-32);
- names are unique.
Optional: --links prints every source URL, one per line, for a link checker.
Run: python3 scripts/check-prime-apps.py [--links]
"""
import glob, os, random, re, sys
import yaml

ROOT = os.path.join(os.path.dirname(__file__), '..', 'src', 'content', 'primeapps')
STATUSES = {'In use', 'Emerging', 'Legacy', 'Historical', 'Research'}

def lucas_lehmer(k: int) -> bool:
    """Exact primality test for the Mersenne number 2^k - 1 (k an odd prime)."""
    m, x = (1 << k) - 1, 4
    for _ in range(k - 2):
        x = x * x - 2
        x = (x & m) + (x >> k)  # reduce mod 2^k - 1 with shifts
        if x >= m: x -= m
    return x == 0

def is_probable_prime(n: int) -> bool:
    if n < 2: return False
    try:
        import gmpy2  # fast path when available
        return bool(gmpy2.is_prime(n, 30))
    except ImportError:
        pass
    k = (n + 1).bit_length() - 1
    if n > 3 and n + 1 == 1 << k:  # Mersenne form: use the exact, much faster Lucas-Lehmer test
        return all(k % q for q in range(2, int(k ** 0.5) + 1)) and lucas_lehmer(k)
    small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
    for p in small:
        if n % p == 0: return n == p
    d, s = n - 1, 0
    while d % 2 == 0: d //= 2; s += 1
    bases = small + [random.randrange(2, n - 1) for _ in range(20)] if n > 40 else small
    for a in bases:
        a %= n
        if a in (0, 1, n - 1): continue
        x = pow(a, d, n)
        if x in (1, n - 1): continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1: break
        else:
            return False
    return True

def evaluate(expr: str) -> int:
    e = expr.replace('−', '-').replace('·', '*').replace('×', '*').replace('^', '**').replace(' ', '')
    if not re.fullmatch(r'[0-9+\-*()]+', e): raise ValueError(f'unsupported expression {expr!r}')
    return eval(e, {'__builtins__': {}})

def main():
    links = '--links' in sys.argv
    errors, names, count, nprimes = [], set(), 0, 0
    for f in sorted(glob.glob(os.path.join(ROOT, '*.yaml'))):
        doc = yaml.safe_load(open(f, encoding='utf-8'))
        for k in ('sector', 'order', 'blurb', 'items'):
            if k not in doc: errors.append(f'{f}: missing {k}')
        for it in doc.get('items', []):
            count += 1
            n = it.get('name', '?')
            for k in ('name', 'sub', 'what', 'why', 'src'):
                if not it.get(k): errors.append(f'{n}: missing {k}')
            if n in names: errors.append(f'duplicate name {n}')
            names.add(n)
            if it.get('status', 'In use') not in STATUSES: errors.append(f'{n}: bad status {it.get("status")}')
            for s in it.get('src', []):
                if not str(s.get('u', '')).startswith('https://') and not str(s.get('u', '')).startswith('http://'):
                    errors.append(f'{n}: bad source {s}')
                elif links:
                    print(s['u'])
            for p in it.get('primes', []) or []:
                nprimes += 1
                try:
                    v = evaluate(str(p))
                except Exception as ex:
                    errors.append(f'{n}: {ex}'); continue
                if not is_probable_prime(v): errors.append(f'{n}: {p} = {v} is NOT prime')
    if not links:
        print(f'{count} entries, {nprimes} listed primes checked')
    for e in errors: print('ERROR', e, file=sys.stderr)
    sys.exit(1 if errors else 0)

if __name__ == '__main__':
    main()
