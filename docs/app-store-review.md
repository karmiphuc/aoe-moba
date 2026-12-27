# Three Roads paid iPad release review

**Hold submission pending evidence.** Commercial sale appears feasible. No source page reviewed showed an explicit noncommercial-only grant for a selected clip. The repository alone cannot establish ownership, the exact inputs to every mix, or clearance of the future app bundle. This is a technical rights review, not a legal opinion.

Reviewed the web release at d0aac18, its two earlier game imports and the changes on this branch. The [inventory](asset-inventory.csv) covers every retained media file by role, size and SHA-256. [Credits](../CREDITS.txt) contains the authors, original links, licenses and edit descriptions. The four files excluded below complete the original inventory. Regenerate with `python tools/inventory.py`. The script also checks the embedded notices against the text file. Hashes identify shipped bytes, not their creators.

## First decisions

1. **Exclude two uncredited legacy effects.** Neither the current nor the version 5 credits identify a source or license for these keys. The branch removes both formats and uses already credited layers in the legacy recipes. The active Three Roads mixer uses neither key. Older public releases and Git history still contain them. Resolve provenance before reusing or redistributing those versions.

| Key | Ogg | MP3 |
|---|---|---|
| crossbow-field | 10be4da6175c12d2.ogg | 9c270030d3b16c99.mp3 |
| axe-air | afabf437703c0377.ogg | 3351429d6202d19e.mp3 |

2. **Recover the mix records.** The 92 primary Ogg effects have group credits but no per-output edit manifest. The original credits referred to a missing manifest. Check the original sessions, source downloads and license records, especially the 17 named AHTu20 inputs and the three gallop derivatives. Record the source for each layer. Replace unresolved mixes with owned or documented alternatives. Do not assume an entire collection is CC0.
3. **Clear the eight attribution-required effects below.** They can be used commercially. Review the actual EULA and packaging for restrictions on recipients' rights. For the lowest-risk release, get explicit App Store permission or replace them with owned or verified CC0 recordings. Include both Ogg and MP3 when replacing a key. Check derived in-game mixes too.
4. **Document ownership.** The repository describes original code and art, but contains a bundled HTML export, no general project license or authorship records, and references to Crownvale source files outside the repo. Obtain the upstream project and written rights for any contractor, employer or third-party contributions. Include procedural models, terrain, shaders, heraldry, hand-drawn icons, item art, UI, text, generated sound effects and procedural score. Confirm the underlying compositions and any AI tool terms. Verify 32 portraits, 32 face crops, six help images, the menu still, silent H.264 film and preview.jpg against source captures. Recreate any unverifiable material. A public repository does not grant commercial rights to someone else's work. Sole owners do not need an open-source license to sell their own code.

## Audio permissions

The following Freesound pages show Attribution 4.0. The crossbow description also specifies 3.0. The existing derivatives were made from public HQ previews. Preserve the download records, verify the preview inputs and applicable platform terms, and get a direct grant if the original download method or rights are unclear. The release branch adds a scrollable Credits & licenses screen with working source links, creator-requested wording, edit notices and license URLs.

| Keys | Source and specific action |
|---|---|
| crossbow-latch | [Iwan Gabovitch](https://freesound.org/people/qubodup/sounds/219455/) asks for a particular credit and working links in games. Resolve 3.0 versus 4.0 in writing or replace first. |
| arrow-air, bowstring | [smcameron](https://freesound.org/people/smcameron/sounds/50773/), [Erdie](https://freesound.org/people/Erdie/sounds/65734/) |
| stab-low, stab-fibres | [Aris621](https://freesound.org/people/Aris621/sounds/478145/), [InspectorJ](https://freesound.org/people/InspectorJ/sounds/413497/). InspectorJ also advertises separate licensing. |
| slash-1, slash-2, slash-3 | beerbelly38 [1](https://freesound.org/people/beerbelly38/sounds/362350/), [2](https://freesound.org/people/beerbelly38/sounds/362349/), [3](https://freesound.org/people/beerbelly38/sounds/362348/) |

[CC BY 4.0 §§2(a)(5)(B), 3](https://creativecommons.org/licenses/by/4.0/legalcode.en) and [3.0 §4](https://creativecommons.org/licenses/by/3.0/legalcode) address attribution and additional restrictions. [Apple's standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) limits redistribution of the app. Determine with counsel whether any terms or effective technological measures actually restrict the licensed sounds. Preserve third-party rights expressly. Neither charging money nor using the App Store alone proves a conflict. A separate web copy is not an automatic cure. See [Creative Commons guidance](https://creativecommons.org/faq/).

**Other sources reviewed** against the links in CREDITS.txt

- Freesound pages for crossbow-snap, crossbow-wood, stab-deep, slash-air and axe-body display Creative Commons 0. Retain provenance for both encodings.
- The [horse archive](https://opengameart.org/content/horse-gallop-on-different-surfaces) is listed under CC BY 4.0 and explicitly contains mixed licenses. The three linked original recordings by D4XX, StephenSaldanha and MrFizzywig display CC0. Confirm whether the selected edits carry additional rights. Rebuild from the CC0 originals if uncertain.
- Tinysized SFX, both rubberduck packs, Cannon Hit, Fire Crackling, Horse Trotting, Metal Impact Sounds, Mechanical Sounds, three BigSoundBank recordings and three SFXMint pages display CC0. Keep the credits and evidence. SFXMint discloses AI generation. CC0 does not guarantee exclusive rights or clear unrelated third-party rights.
- [AHTu20](https://ahtu20.itch.io/fantasy-sfx-free-sampler) permits commercial games and apps, asks against sound-pack resale or redistribution and discloses Stable Audio 3 generation. Keep the effects integrated into the game. Confirm the downloaded archive terms and the existing raw public hosting if uncertain. Do not market or distribute a standalone sample library.

## Software and storefront

- Retain three.js MIT, Lucide ISC and Cole Bemis/Feather MIT notices and both complete SIL OFL 1.1 notices for Inter and Cinzel. Commercial bundling is generally allowed. Do not sell the fonts by themselves. Verify upstream versions, font modifications, reserved names and the icon subset before signing. The Inter notice mentions Italic while the shipped font reports regular styles. Keep notices in the binary and visible offline. No external runtime library CDN was found.
- Use Three Roads branding. Clear the name and artwork in intended markets before spending on launch. Avoid Age of Empires, AoE, Microsoft branding or implied affiliation in the title, keywords, icon and screenshots. The README disclaimer is not a license.
- This is a web game without an iOS submission project. Follow [Apple review guidelines](https://developer.apple.com/app-store/review/guidelines/) 2.3.7, 2.5.2, 4.1, 4.2, 5.1.1 and 5.2. Bundle the code and media, provide an app-like offline experience and verify local asset fetching, working external credit links, suspend/resume, touch, hardware keyboard, WebGL 2 multi-draw and Ogg/Opus on supported devices. A thin website wrapper risks rejection. Include an accessible in-app privacy policy and App Store Connect URL and accurate privacy, age and rights declarations. Recheck any native SDKs or analytics added later.
- A paid download is distinct from selling digital unlocks. Complete Apple's paid-app agreements, tax and banking setup, and review guideline 3.1.1 if adding in-app purchases. Obtain a final legal review of unresolved ownership and distribution terms before publication.
