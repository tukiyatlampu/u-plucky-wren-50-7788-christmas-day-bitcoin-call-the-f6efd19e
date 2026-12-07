# Test Results

Real local runs, 8 Dec 2026 (WIB), Node, no dependencies.

## Commands

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
sha256sum /tmp/out1/entry.txt /tmp/out2/entry.txt
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt
```

## Output

```text
wrote /tmp/out1/entry.txt: 727 characters
wrote /tmp/out2/entry.txt: 727 characters
e4f8527cca85eef22886529adab5e23ca6629a5160dccb91748f175a58167269  /tmp/out1/entry.txt
e4f8527cca85eef22886529adab5e23ca6629a5160dccb91748f175a58167269  /tmp/out2/entry.txt
CMP-IDENTICAL
codepoints 727 bytes 727
double_space False
```

## Verdict

- Deterministic: two runs byte-identical, same sha256.
- Gate: 727 code points, within 1–800; UTF-8; not whitespace only; no double spaces.
- In-code validation passed: Christmas call + range + confidence + invalidation present; point $50,000 inside $45,600–$52,000; +5.0% from $47,636 spot; 38.2% retracement of $40,800–$48,767 ≈ $45,724; rebound from $40,800 ≈ 16.8%.
- Read-back verification inside `main.ts` passed on both runs (exit 0).
