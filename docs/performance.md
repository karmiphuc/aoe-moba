# Lossless performance measurements

Compared with d0aac18. No image, video, font or sound was re-encoded. No render resolution, geometry detail, frame cap or simulation tick rate was lowered. One undocumented effect in an obsolete recipe was excluded as described in the [rights review](app-store-review.md). The mobile auto-quality controller now allows for the intentional 30 fps interval before deciding the device is struggling.

| Measurement | Before | Candidate |
|---|---:|---:|
| HTML, decimal MB | 7.36 | 6.31 |
| HTML at gzip level 6, MB | 2.61 | 1.84 |
| Tablet load through audio preparation, estimated MB | 3.31 | 2.47 |
| Requests through that point | 111 | 108 |
| Raw HTML and all game media, MB | 9.86 | 9.60 |
| Visibility microbenchmark, median ms | 220.3 | 67.0 |
| Road traversal microbenchmark, median ms | 85.8 | 27.4 |

Transfer estimate uses gzip level 6 for HTML and actual media byte counts requested by headless Chromium with touch at 1024 × 768. Excludes headers, later screens, preview.jpg and formal documentation. It is not a timing measurement or App Store download estimate. The browser now fetches only needed portraits and help images, which can add requests on first use. All 70 extracted WebPs matched their original embedded bytes exactly. The active mixer skips the obsolete battle loop. Desktop video uses browser streaming instead of buffering a second copy as a blob.

The visibility calculation reuses grid ray offsets and scratch storage. Road lookup caches segment lengths while preserving subtraction order. Stationary units skip redundant movement checks. Pausing keeps the last rendered view, with redraws for resize and quality settings. In a software-rendered match the frame counter held steady across a four-second pause. The credits screen was exercised at 768 × 1024, 1024 × 768 and 1180 × 820. No physical-device FPS, thermal, energy or native iOS claims.

## Reproduce

From the repo root with Node, Playwright and Chromium installed, use a trusted baseline.

```sh
git show d0aac18:index.html > ../baseline.html
node tools/geometry.cjs ../baseline.html
node tools/benchmark.cjs ../baseline.html index.html
node tools/benchmark.cjs index.html ../baseline.html
python tools/inventory.py
```

The Node microbenchmarks alternate order for ten rounds, discarding two warmups. They use a synthetic obstacle map sampled every eleventh tile and 80,000 queries on a 96-point road. These numbers describe only the two functions.

The Chromium test runs seven 120-second simulations per build, excludes the first for timing, hashes 84 snapshots of unit positions, health, targets and structure health, and compares visibility lists and radius cutoffs for all 26,784 real map cells. Both orders matched. In one comparison warm median simulation time dropped from 3,193 to 1,766 ms. In reverse order the candidate took 2,107 ms against 2,012 ms baseline. Shared CPU variability makes an overall speedup inconclusive. These tests exclude WebGL drawing and audio. Set CHROMIUM to override the default executable path.
