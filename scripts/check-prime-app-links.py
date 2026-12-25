#!/usr/bin/env python3
"""Check that every source link in the N Prime applications catalogue resolves.

Wikipedia links are checked in batches through the MediaWiki API (page must exist; redirects are fine).
Other links get a GET with a browser-like user agent. Hosts that refuse automated clients
(401/403/429 from publishers such as ACM or INFORMS) and temporary 5xx errors are warnings, not failures.
Run: python3 scripts/check-prime-app-links.py   (needs network)
"""
import json, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

# Wikimedia asks bots for an honest, descriptive user agent; publishers often refuse non-browser ones.
WIKI_UA = 'nprime-linkcheck/1.0 (https://nihalsulaiman.com/n-prime/applications/; GitHub Actions)'
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36 nprime-linkcheck'
urls = sorted(set(subprocess.run([sys.executable, 'scripts/check-prime-apps.py', '--links'], capture_output=True, text=True, check=True).stdout.split()))
wiki = [u for u in urls if u.startswith('https://en.wikipedia.org/wiki/')]
other = [u for u in urls if u not in wiki]
bad, warn = [], []

def title(u):
    t = urllib.parse.unquote(u.split('/wiki/', 1)[1].split('#', 1)[0])
    return t.replace('_', ' ')

titles = sorted({title(u) for u in wiki})
for i in range(0, len(titles), 40):
    chunk = titles[i:i + 40]
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'redirects': 1, 'titles': '|'.join(chunk)})
    req = urllib.request.Request('https://en.wikipedia.org/w/api.php?' + q, headers={'User-Agent': WIKI_UA})
    for attempt in range(4):
        try:
            data = json.load(urllib.request.urlopen(req, timeout=30)); break
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 3: raise
            time.sleep(10 * (attempt + 1))
    for p in data['query']['pages'].values():
        if 'missing' in p or 'invalid' in p:
            bad.append(f'Wikipedia page missing: {p.get("title")}')
    time.sleep(1)

def check(u):
    code = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(u, headers={'User-Agent': UA, 'Accept': 'text/html,application/pdf,*/*'})
            with urllib.request.urlopen(req, timeout=30) as r:
                code = r.status
            break
        except urllib.error.HTTPError as e:
            code = e.code
            if code in (429, 503): time.sleep(3); continue
            break
        except Exception as e:
            code = f'error {type(e).__name__}: {e}'
            time.sleep(2)
    return u, code

with ThreadPoolExecutor(8) as ex:
    for u, code in ex.map(check, other):
        if isinstance(code, int) and 200 <= code < 300: continue
        if code in (401, 403, 429): warn.append(f'{code} (blocks bots?) {u}')
        elif isinstance(code, int) and code >= 500: warn.append(f'{code} (server error, likely temporary) {u}')
        else: bad.append(f'{code} {u}')

print(f'{len(urls)} links: {len(wiki)} Wikipedia ({len(titles)} pages), {len(other)} other')
for w in warn: print('WARN', w)
for b in bad: print('FAIL', b)
sys.exit(1 if bad else 0)
