# Sujavix Global launch checklist

Keep the site in private review until the buyer-facing information and use of every photograph have been approved. The application is static. No deployment or domain changes are part of this build.

## Brand and buyer contact

- [ ] Check the white-background artwork at `public/assets/brand/logo.png`, the favicon crop at `icon.png` and the archived copy `logo.jpeg` against `docs/logo.jpeg`. The white footer badge can be retired when a white-text transparent SVG is available.
- [ ] In `src/data/siteConfig.js` verify Vikas R, International Business Development, +91 70267 51365, vikas@sujavix.com, www.sujavix.com and the Tiptur head office and Bangalore admin office against the supplied business card. Confirm WhatsApp on 917026751365. The card lists a phone number and does not explicitly identify a WhatsApp account.
- [ ] Supply yard or warehouse address, business hours, map embed URL, Instagram, LinkedIn, Facebook, YouTube and IndiaMART. Until then the site shows address guidance and omits empty social links. Confirm team bios, photo, founder or director names and roles.
- [ ] Approve story, vision, mission, quality pillars, hero labels, headlines and subtitles, trust highlights, gallery captions, mosaic promise, quote, callout, export promise, page titles and descriptions. Check the six FAQ answers on MOQ, sizing, samples, inspection, shipping and lead times. Replace the Privacy and Terms drafts.
- [ ] Review `src/data/copy.js` for headings, CTA labels, footer text and enquiry wording. Check `fields`, subject and default WhatsApp message in `siteConfig.js` and form validation in `enquiry.js`. Test both draft handoffs on a device with the intended apps. The site stores and sends no form submissions itself.
- [ ] Confirm each stage, machine, check, finish, live HD call, SGS availability, A-frame treatment, foam, moisture protection, container supervision and FOB/CIF option in `src/data/process.js` and `certifications.js`.

## Films and fallback posters

The original files under `docs/` remain untouched. All eleven numbered pairs below are byte-for-byte copies in `public/media/clips/`. Check publication consent, watermarks and captions. The large `docs/sujavix.mp4` is excluded from the web build. Source clips are silent.

| MP4 | Matching still | Gallery subject |
| --- | --- | --- |
| clip_00.mp4 | clip_00.jpg | Quarry panorama |
| clip_01.mp4 | clip_01.jpg | Block handling |
| clip_02.mp4 | clip_02.jpg | Block selection |
| clip_03.mp4 | clip_03.jpg | The block yard |
| clip_04.mp4 | clip_04.jpg | Cutting line |
| clip_05.mp4 | clip_05.jpg | Diamond wire cutting |
| clip_06.mp4 | clip_06.jpg | Polishing line |
| clip_07.mp4 | clip_07.jpg | Slab inspection |
| clip_08.mp4 | clip_08.jpg | Inside the warehouse |
| clip_09.mp4 | clip_09.jpg | Container loading |
| clip_10.mp4 | clip_10.jpg | Container sealing |

- [ ] Replace or approve `public/media/quarry.mp4` and `quarry.jpg`. The opening landscape is an AI-generated illustration. The nine-second loop animates the excavator, three birds crossing the sun and two workers beside a stone block. The scene does not document the company’s site. Inner banners use the still poster. Watch Film opens the supplied clip 00.
- [ ] Check `public/media/cutting.mp4` + `cutting.jpg`, `polishing.mp4` + `polishing.jpg`, and `dispatch.mp4` + `dispatch.jpg`. These are cropped, retimed edits of clips 05, 06 and 09. The mosaic uses those edits and clip 07. The documentary uses original clips 00, 05, 06 and 09.
- [ ] The Stone Collection uses `public/media/showroom-factory.webp`, an AI-generated placeholder. Replace it via `siteConfig.backdrop` with an approved, wide factory photo (3:2, ideally 2000 px or wider). Keep the middle clear, equipment at the sides and the foreground floor visible. The older `factory-backdrop.jpg` is a copy of clip 08’s poster. The About image is the clip 02 still.
- [ ] The showroom simulates slab geometry from sample textures. Supply front-on, colour-accurate, high-resolution slab photos for better grain and vein detail. Keep the preview notice unless the UI is backed by verified lot photography.
- [ ] Keep MP4s and matching JPGs together. If retiring footage, set its clip field to null and provide a valid JPG poster. Verify the gallery and modal after each change.

## Documents

All seven records in `src/data/certifications.js` are samples pending upload. They do not establish certification. Obtain approved, appropriately redacted records, confirm scope and validity, or remove inapplicable items. Use per-record objects with `preview` set to a scan or PDF, `download` set to a document URL, and update `status` and `note`. Use root-relative URLs such as `/docs/gst.pdf` for files in `public/docs/`. These files become public.

- [ ] GST Registration
- [ ] IEC — Import Export Code
- [ ] MSME Udyam Registration
- [ ] ISO 9001 Quality Compliance
- [ ] ISPM-15 Export Packaging
- [ ] Phytosanitary / Fumigation Docs
- [ ] Trade Association / Chamber Membership

## Temporary catalog

The [Lakiven catalog](https://www.lakiven.com/products.html) and [homepage](https://www.lakiven.com/) were checked for references. The 113 JPEGs below are temporary third-party images, some at very low resolution. No publication licence is assumed. Replace them with approved full-slab images, or secure permission before any public use. Remove unused temporary files from public before deployment. The site makes no runtime requests to Lakiven.

The following filenames are relative to `public/temp-lakiven/`. Each source URL uses `https://www.lakiven.com/assets/img/stones/` followed by that filename. Review all names, colour families, origins, forms, finishes, summaries, applications and actual availability in `src/data/products.js`. Change the image path if relocating files, remove the illustration flag where applicable, and clear `isTempPlaceholder` for approved entries. Blue Dunes and Black Forest are also used in the mosaic or quote band.

### Granite

- [ ] Sira Grey — `granite-sira-grey.jpg`
- [ ] Black Galaxy — `granite-black-galaxy.jpg`
- [ ] Black Pearl — `granite-black-pearl.jpg`
- [ ] Diamond Galaxy — `granite-diamond-galaxy.jpg`
- [ ] Steel Grey — `granite-steel-grey.jpg`
- [ ] Miracle White — `granite-miracle-white.jpg`
- [ ] Tan Brown — `granite-tan-brown.jpg`
- [ ] Absolute Black — `granite-absolute-black.jpg`
- [ ] Premium Black — `granite-premium-black.jpg`
- [ ] Jet Black — `granite-jet-black.jpg`
- [ ] Impala Black — `granite-impala-black.jpg`
- [ ] Bengal Black — `granite-bengal-black.jpg`
- [ ] Black Forest — `granite-black-forest.jpg`
- [ ] Black Markino — `granite-black-markino.jpg`
- [ ] Colombo Juparana — `granite-colombo-juparana.jpg`
- [ ] Indian Juparana — `granite-indian-juparana.jpg`
- [ ] French White — `granite-french-white.jpg`
- [ ] Lavender Blue — `granite-lavender-blue.jpg`
- [ ] Blue Dunes — `granite-blue-dunes.jpg`
- [ ] Himalaya Pink — `granite-himalaya-pink.jpg`
- [ ] Alaska White — `granite-alaska-white.jpg`
- [ ] Rosy Pink — `granite-rosy-pink.jpg`
- [ ] Monte Cristo — `granite-monte-cristo.jpg`
- [ ] Coffee Brown — `granite-coffee-brown.jpg`
- [ ] Chiku Pearl — `granite-chiku-pearl.jpg`
- [ ] Flash Blue — `granite-flash-blue.jpg`
- [ ] Paradiso Bash — `granite-paradiso-bash.jpg`
- [ ] Vizag Blue — `granite-vizag-blue.jpg`
- [ ] Paradiso Classic — `granite-paradiso-classic.jpg`
- [ ] Crystal Blue — `granite-crystal-blue.jpg`
- [ ] Atlantic Blue — `granite-atlantic-blue.jpg`
- [ ] Kuppam Green — `granite-kuppam-green.jpg`
- [ ] Romantic Pink — `granite-romantic-pink.jpg`
- [ ] Hassan Green — `granite-hassan-green.jpg`
- [ ] Adoni Brown — `granite-adoni-brown.jpg`
- [ ] Red Pearl — `granite-red-pearl.jpg`
- [ ] Sapphire Blue — `granite-sapphire-blue.jpg`
- [ ] Imperial Red — `granite-imperial-red.jpg`
- [ ] Indian Mahogany — `granite-indian-mahogany.jpg`
- [ ] Multicolour Red — `granite-multicolour-red.jpg`
- [ ] Cat's Eye — `granite-cats-eye.jpg`
- [ ] Asian Top — `granite-asian-top.jpg`

### Marble

- [ ] Banswara White — `marble-banswara-white.jpg`
- [ ] Bottochino — `marble-bottochino.jpg`
- [ ] Bruno White — `marble-bruno-white.jpg`
- [ ] Carbon Black — `marble-carbon-black.jpg`
- [ ] Cloud Grey — `marble-cloud-grey.jpg`
- [ ] Dark Emperador — `marble-dark-emperador.jpg`
- [ ] Diana — `marble-diana.jpg`
- [ ] Fantasy Brown — `marble-fantasy-brown.jpg`
- [ ] Flamingo — `marble-flamingo.jpg`
- [ ] Green Onyx — `marble-green-onyx.jpg`
- [ ] Himalayan Onyx — `marble-himalayan-onyx.jpg`
- [ ] Indian Green — `marble-indian-green.jpg`
- [ ] Jade Green Onyx — `marble-jade-green-onyx.jpg`
- [ ] Marine Black — `marble-marine-black.jpg`
- [ ] Millenium Grey — `marble-millenium-grey.jpg`
- [ ] Panda White — `marble-panda-white.jpg`
- [ ] Pink Onyx — `marble-pink-onyx.jpg`
- [ ] Rain Forest Brown — `marble-rainforest-brown.jpg`
- [ ] Rain Forest Green — `marble-rainforest-green.jpg`
- [ ] River Blue — `marble-river-blue.jpg`
- [ ] Spider Green Dark — `marble-spider-green-dark.jpg`
- [ ] Spider Green — `marble-spider-green.jpg`
- [ ] Statuario — `marble-statuario.jpg`
- [ ] Toronto Brown — `marble-toronto-brown.jpg`

### Limestone

- [ ] Mint Green Raindrop — `limestone-mint-green-raindrop.jpg`
- [ ] Cemento Raindrop — `limestone-cemento-raindrop.jpg`
- [ ] Heena Raindrop — `limestone-heena-raindrop.jpg`
- [ ] Olive Green Velvet — `limestone-olive-green-velvet.jpg`
- [ ] Blue Raindrop — `limestone-blue-raindrop.jpg`
- [ ] Chocolate Raindrop — `limestone-chocolate-raindrop.jpg`
- [ ] Chocolate Velvet — `limestone-chocolate-velvet.jpg`
- [ ] Yellow Velvet — `limestone-yellow-velvet.jpg`
- [ ] Grey Velvet — `limestone-grey-velvet.jpg`
- [ ] Zed Black Ratin — `limestone-zed-black-ratin.jpg`
- [ ] Cemento Bush Hammer — `limestone-cemento-bush-hammer.jpg`
- [ ] Cemento Velvet — `limestone-cemento-velvet.jpg`
- [ ] Zed Black Raindrop — `limestone-zed-black-raindrop.jpg`
- [ ] Zed Black Velvet — `limestone-zed-black-velvet.jpg`
- [ ] Yellow Fluted — `limestone-yellow-fluted.jpg`
- [ ] Grey Fluted — `limestone-grey-fluted.jpg`
- [ ] Yellow Raindrop — `limestone-yellow-raindrop.jpg`
- [ ] Pink Velvet — `limestone-pink-velvet.jpg`
- [ ] Chocolate Antique — `limestone-chocolate-antique.jpg`
- [ ] Mint Green Antique — `limestone-mint-green-antique.jpg`
- [ ] Olive Green Antique — `limestone-olive-green-antique.jpg`
- [ ] Grey Antique — `limestone-grey-antique.jpg`
- [ ] Zed Black Antique — `limestone-zed-black-antique.jpg`
- [ ] Yellow Ratin — `limestone-yellow-ratin.jpg`
- [ ] Black Bush Hammer — `limestone-black-bush-hammer.jpg`
- [ ] Short Blast — `limestone-short-blast.jpg`
- [ ] Mint Green Velvet — `limestone-mint-green-velvet.jpg`

### Sandstone

- [ ] Desert Royale Emberstone — `sandstone-desert-royale-emberstone.jpg`
- [ ] Desert Royale Ember Brush — `sandstone-desert-royale-ember-brush.jpg`
- [ ] Pearl Ivory Stone Dune — `sandstone-pearl-ivory-stone-dune.jpg`
- [ ] Pearl Ivory Ocean Brush — `sandstone-pearl-ivory-ocean-brush.jpg`
- [ ] Silver Hue Canyon — `sandstone-silver-hue-canyon.jpg`
- [ ] Silver Hue Linear — `sandstone-silver-hue-linear.jpg`
- [ ] Mocha Brown Antique — `sandstone-mocha-brown-antique.jpg`
- [ ] Mocha Brown Thermal Blast — `sandstone-mocha-brown-thermal-blast-cotton.jpg`
- [ ] Sage Green Antique — `sandstone-sage-green-antique.jpg`
- [ ] Sage Green Honed — `sandstone-sage-green-honed.jpg`
- [ ] Twin Tone Silkgrain — `sandstone-twin-tone-silkgrain.jpg`
- [ ] Twin Tone Sparkling — `sandstone-twin-tone-sparkling.jpg`
- [ ] Russet Red Antique — `sandstone-russet-red-antique.jpg`
- [ ] Russet Red Sparkling — `sandstone-russet-red-sparkling.jpg`
- [ ] Camel Dust Matte — `sandstone-camel-dust-matte.jpg`
- [ ] Camel Dust Sparkling — `sandstone-camel-dust-sparkling.jpg`
- [ ] Albion White Matte — `sandstone-albion-white-matte.jpg`
- [ ] Albion White Sparkling — `sandstone-albion-white-sparkling.jpg`
- [ ] Tan Brown Tumbled — `sandstone-tan-brown-tumbled.jpg`
- [ ] Tan Brown Sparkling — `sandstone-tan-brown-sparkling.jpg`

### Additional sandstone references

These six brief examples were absent from the retrieved catalog. They use seeded SVG illustrations from `StoneImage.jsx`. Add each file below and remove the matching fourth value, `illustration`, from its shade row.

- [ ] Kandla Grey — `sandstone-kandla-grey.jpg`
- [ ] Raj Green — `sandstone-raj-green.jpg`
- [ ] Autumn Brown — `sandstone-autumn-brown.jpg`
- [ ] Fossil Mint — `sandstone-fossil-mint.jpg`
- [ ] Kandla Yellow — `sandstone-kandla-yellow.jpg`
- [ ] Agra Red — `sandstone-agra-red.jpg`

## Final checks

Run `npm run lint`, `npm run build` and `npm test` before connecting DNS. Confirm the business can use the chosen hosting plan. See [README](README.md) for deployment details.
