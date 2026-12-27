# aoe-moba

**Three Roads** is a free hero battle game that runs in your browser. Nothing to install.

### [Play now](https://karmiphuc.github.io/aoe-moba/)

![In the game](preview.jpg)

- Five against five on three roads, with a bandit forest between them
- 32 heroes, each with four abilities, talents and pixel-art gear
- Marching waves, siege engines, towers and gates to bring down
- A war chest your side shares: better troops, warbands, repairs, war drums
- Hire up to four guards of your own
- Normal and Hard computer players who see only what their side sees
- From above, or over the shoulder

Use a recent browser with WebGL 2 and WEBGL_multi_draw. Desktop mouse and keyboard controls are supported. On touch tablets, landscape is recommended: tap the ground to walk, an enemy to attack, or an ability followed by its target. Bluetooth keyboard bindings remain available in Settings. Cancel aim and Pause are available on screen.

Touch devices default to Battery (30 fps); switch to Smooth (60 fps) during a match. Both retain the same models, textures and effects. Rendering stops while the page is hidden. Actual heat and battery use depend on the device.

The HTML is about 6.31 MB, with about 3.28 MB of separate media. These media are byte-identical to the embedded originals and can be cached independently. Serve the entire repository over HTTP(S), including `assets/`; copying `index.html` alone is no longer sufficient. Browser caching may avoid repeat downloads, but offline play is not guaranteed.

## Credits

Built with [three.js](https://threejs.org). Fonts, icons and sounds belong to their makers and keep their own licences: see [CREDITS.txt](CREDITS.txt). Please don't extract the sounds to share them as sound packs.

See the [release review](docs/app-store-review.md), [asset inventory](docs/asset-inventory.csv) and [performance measurements](docs/performance.md).

## Not affiliated

An independent fan-made game with its own code and art. It contains no files from Age of Empires, and is not affiliated with or endorsed by Microsoft, World's Edge or Xbox Game Studios. Age of Empires is a trademark of Microsoft.
