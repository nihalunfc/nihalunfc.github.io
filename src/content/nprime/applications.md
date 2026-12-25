---
title: "Applications"
summary: "A searchable catalogue of where prime numbers are actually used today: cryptography, blockchains, computing, ID numbers, mobile networks, satellite navigation, acoustics, imaging, gears, experiment design, music and more. Each entry says why primes specifically matter and links its sources."
status: In progress
order: 8
theme: atlas
date: 2026-12-06T02:28:00-05:00
updated: 2026-12-10T05:20:00-05:00
links:
  - { label: "Download the catalogue (JSON)", href: "/n-prime/applications-data.json" }
  - { label: "Download the catalogue (CSV)", href: "/n-prime/applications-data.csv" }
parts:
  - { name: "Catalogue structure: sectors, sub-sectors, search and filters", done: true }
  - { name: "First release: cryptography, computing, identifiers, telecom, physics, engineering, design of experiments, culture", done: true }
  - { name: "Every listed prime machine-checked; every source link checked", done: true }
  - { name: "Second pass: more sectors and entries, with primary sources", done: true, note: "Primary sources (standards, original papers, official manuals) added to 11 of the 15 highlighted entries that cited only Wikipedia, plus Plackett–Burman. A search for further uses (Halton and Faure sequences, Costas arrays, Zadoff–Chu, the UMTS interleaver, Weil codes, hunting-tooth gears and others) found them already listed, so no new sector was needed. Four highlighted entries (check-digit principle, Schroeder diffusers, just intonation, Arecibo message) still rely on encyclopaedia sources." }
---
This page collects real uses of prime numbers: places where a specific prime, or the fact that a number is prime, does actual work in a product, standard, machine or natural system. It feeds a separate N Prime study, so accuracy comes before volume.

## What counts

- **Included:** a use where primality matters, with a reason that can be checked: RSA's two secret primes, ML-KEM's modulus 3329, the prime 11 behind ISBN-10 check digits, the prime-length Zadoff–Chu sequences in every 4G and 5G phone.
- **Not included:** things that only involve whole numbers or coprime pairs, Fibonacci patterns that are often mislabelled as primes, and claims that I could not trace to a source.
- **Sorted** by sector and sub-sector. Major applications (widest reach, or the clearest dependence on primes) are starred and highlighted. Status marks uses that are emerging, research-stage, legacy or historical.
- **Checked:** every number listed as a prime is tested by a script (Lucas–Lehmer for Mersenne numbers, Miller–Rabin otherwise), and every source link is checked on each change. The check already caught one popular "prime" constant that is not prime (see *Spatial hashing*).

Open any entry for a short explanation of why primes matter there. The full catalogue can be downloaded as [JSON](/n-prime/applications-data.json) or [CSV](/n-prime/applications-data.csv) for other analyses.
