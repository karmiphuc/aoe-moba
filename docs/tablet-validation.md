# Original tablet changes and validation (5df86df)

See [current measurements](performance.md) for the newer release branch.

- Headless Chromium touch viewport: 1180 × 820, menu and hero selection start without page errors.
- All inline scripts pass JavaScript syntax checks.
- 126 extracted assets checked by SHA-256 against original embedded bytes; no transcoding.
- Initial HTML: 10,682,421 → approximately 7,362,000 bytes. External assets: 2,495,678 bytes. Total uncompressed payload approximately 9.86 MB; not all media are needed at startup.
- Existing desktop controls and saved keyboard mappings retained.

## Device checks before release

Test on physical iPad Safari in landscape and portrait, with and without a Bluetooth keyboard. Confirm movement, enemy targeting, all four abilities, items, cancel aim, minimap, shop, war chest, pause/resume, screen rotation and sleep/wake. Measure a sustained match's battery and temperature: no physical-device thermal measurements were available in Cloud.

The existing WebGL 2 / WEBGL_multi_draw requirement remains. Older iPad browsers lacking that extension cannot start the game. No renderer fallback has been introduced.

Media now require the assets directory over HTTP(S). Test a cold and warm cache on the deployment host. Compression and cache headers are host-controlled; gzip/Brotli precompressed files are not added because GitHub Pages would not automatically serve them with the required content encoding.
