/* =========================================================
   PROJECTS — the single place to edit your work.
   Each project gets its own case study page: project.html?p=<slug>
   Put a project's images in assets/work/<slug>/

   Project fields
   - slug, name, tagline, year, cover, accent (card colour)
   - type: 'Client project — Saudi Arabia' or 'Self-initiated concept' (hidden while 'TODO')
   - client: optional client name (shown only when filled)
   - info: the table under the title, e.g. { Scope: '...', Role: '...', Industry: '...', Year: '...' }
   - credits: [{ role, name }]
   - blocks: the case study, top to bottom. Block types:

     { type: 'text', label: 'The story', text: ['Paragraph one', 'Paragraph two'] }
     { type: 'quote', text: 'A big italic line that breaks the rhythm.' }
     { type: 'image', src: 'assets/work/x/01.jpg', alt: 'What the image shows' }
     { type: 'images', src: ['a.jpg', 'b.jpg'], alt: ['…', '…'] }   2–4 images side by side
     { type: 'video', src: 'x.mp4', poster: 'x.webp', alt: '…' }
     { type: 'palette', label: 'Colour', colors: [{ hex: '#004236', name: 'Main', pct: 70 }] }
     { type: 'keywords', label: 'Brand personality', words: ['Arabian', 'Heritage', 'Elegance'] }
   ========================================================= */
window.PROJECTS = [
  {
    slug: 'ghazl',
    name: 'Ghazl',
    tagline: 'An equestrian leather house — elegance unbound.',
    category: 'Brand Identity',
    year: 2026,
    accent: '#523429',
    cover: 'assets/work/ghazl/11.webp',
    theme: {                   // the case-study page takes the brand's own look
      fonts: 'Italiana&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400',
      display: '"Italiana", serif', body: '"Cormorant Garamond", serif',
      weight: 400, track: '0.02em', upper: true, bodySize: 1.15,
      bg: '#221512', fg: '#D8C2A0', muted: '#9A8470', line: 'rgba(216,194,160,.18)', panel: '#523429', panelFg: '#E8D6B8',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Bilingual logo, winged gazelle mark, packaging, social media',
      Role: 'Brand designer',
      Industry: 'Equestrian leather goods',
      Year: '2026',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["GHAZL (غَزْل) is a leather goods brand for equestrians and their horses: riding boots, gloves, bridles and the gear around them.", "The identity presents these pieces as refined everyday objects, not just sports equipment."] },
      { type: "image", src: "assets/work/ghazl/00-logo.webp", alt: "Ghazl bilingual logo — Arabic calligraphy above the Latin wordmark, with the line Elegance Unbound" },
      { type: "text", label: "Concept", text: ["The name carries two meanings: “ghazl” is the Arabic word for spinning and stitching thread, and “gazelle” gives the winged gazelle mark.", "Thread and motion come together in one symbol, with the tagline Elegance Unbound. The mark appears embossed in leather and sealed in wax, so the identity feels crafted, not printed."] },
      { type: "image", src: "assets/work/ghazl/06.webp", alt: "Riding boots in a wood-panelled room with the five Ghazl brand pillars set over the image" },
      { type: "image", src: "assets/work/ghazl/14.webp", alt: "Ghazl winged-gazelle wax seal with the brand statement on a sand background" },
      { type: "video", src: "assets/work/ghazl/anim-cards.mp4", poster: "assets/work/ghazl/anim-cards-poster.webp", alt: "Animated Ghazl social story cards in brown and green" },
      { type: "quote", text: "Built on a different kind of bond." },
      { type: "image", src: "assets/work/ghazl/08.webp", alt: "Rider on horseback in a forest with the line Built on a different kind of bond" },
      { type: "image", src: "assets/work/ghazl/09.webp", alt: "Construction drawing of the Ghazl Arabic and Latin wordmark beside the winged-gazelle mark" },
      { type: "video", src: "assets/work/ghazl/anim-colors.mp4", poster: "assets/work/ghazl/anim-colors-poster.webp", alt: "Animated Ghazl colour palette — chocolate, espresso, forest green and sand" },
      { type: "text", label: "Mood & Tone", text: ["Warm, quiet and confident. Deep espresso and chocolate browns, forest green and sand, with brass touches.", "Imagery follows a classic lifestyle direction — club interiors, leather objects, first light — instead of stable scenes."] },
      { type: "image", src: "assets/work/ghazl/13.webp", alt: "Ghazl Instagram profile card with a galloping horse and a leather saddle" },
      { type: "image", src: "assets/work/ghazl/04.webp", alt: "Leather hang tag embossed with the Ghazl logo and winged-gazelle mark" },
      { type: "image", src: "assets/work/ghazl/03.webp", alt: "Forest-green Ghazl shopping bag with leather handles and a wax seal" },
      { type: "image", src: "assets/work/ghazl/10.webp", alt: "Horse and rider behind Ghazl brand cards in espresso and forest green" },
      { type: "text", label: "Target Group", text: ["Riders and equestrian-minded buyers who value craftsmanship and heritage, and who want their gear to look as good off the horse as on it."] },
      { type: "image", src: "assets/work/ghazl/12.webp", alt: "Leather riding gloves in a green Ghazl gift box with an embossed card" },
      { type: "image", src: "assets/work/ghazl/01.webp", alt: "Rider buckling a leather riding boot in a stable" },
      { type: "image", src: "assets/work/ghazl/02.webp", alt: "Leather bridle in a green Ghazl box on a wooden table" },
      { type: "image", src: "assets/work/ghazl/05.webp", alt: "Pair of leather riding boots on a bench with the Ghazl brand statement" },
    ],
    credits: [{ role: 'Brand identity, packaging, art direction', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'sakin',
    name: 'Sakin',
    tagline: 'More than coffee. Find your calm.',
    category: 'Brand Identity & Packaging',
    year: 2026,
    accent: '#404b3a',
    cover: 'assets/work/sakin/03-chair-bag.webp',
    theme: {
      fonts: 'Marcellus&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400',
      display: '"Marcellus", serif', body: '"Cormorant Garamond", serif',
      weight: 400, track: '0.04em', upper: true, bodySize: 1.15,
      bg: '#0B0C0A', fg: '#E3DDCB', muted: '#8F8B7C', line: 'rgba(227,221,203,.16)', panel: '#2F3A2E', panelFg: '#E3DDCB',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Bilingual logo, calligraphy, packaging, menus, social media',
      Role: 'Brand designer',
      Industry: 'Specialty coffee',
      Year: '2026',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["SAKIN is a specialty coffee identity built around calm, presence and the ritual of coffee.", "The system covers the logo, bilingual Arabic and English typography, calligraphy, packaging, cups, takeaway bags, menus and social media."] },
      { type: "image", src: "assets/work/sakin/01-envelope.webp", alt: "Black Sakin envelope sealed with the calligraphic monogram sticker" },
      { type: "text", label: "Concept", text: ["Inspired by the Arabic concept of “ساكن” — still, calm — the identity translates stillness and intentional moments into a dark, refined visual language."] },
      { type: "image", src: "assets/work/sakin/02-intro.webp", alt: "Sakin wordmark beside the project introduction on black" },
      { type: "image", src: "assets/work/sakin/03-chair-bag.webp", alt: "Green Sakin coffee bag and iced coffee on a folding chair" },
      { type: "image", src: "assets/work/sakin/04-falling-bags.webp", alt: "Sakin coffee pouches in green, cream and brown falling through the frame" },
      { type: "image", src: "assets/work/sakin/05-tray.webp", alt: "Sakin takeaway cup and croissant on a cream tray with a branded napkin" },
      { type: "image", src: "assets/work/sakin/06-logo-construction.webp", alt: "Construction points on the Sakin Arabic calligraphy and Latin wordmark" },
      { type: "text", label: "Mood & Tone", text: ["Deep forest green, warm cream, muted brown and subtle gold create a grounded, sophisticated atmosphere.", "Elegant serif type and distinctive Arabic calligraphy give the brand a strong cultural character, while cinematic art direction and tactile materials keep it quiet and understated."] },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#2F3A2E', name: 'Forest', pct: 45 },
        { hex: '#E3DDCB', name: 'Cream', pct: 30 },
        { hex: '#5B4434', name: 'Roast', pct: 15 },
        { hex: '#B49A63', name: 'Gold', pct: 10 },
      ] },
      { type: "image", src: "assets/work/sakin/07-espresso.webp", alt: "Sakin cups on an espresso machine drip tray" },
      { type: "image", src: "assets/work/sakin/08-stool.webp", alt: "Sakin cup and cinnamon roll in a paper carrier on a stool" },
      { type: "image", src: "assets/work/sakin/09-stories.webp", alt: "Three Sakin Instagram stories set in a dark café" },
      { type: "image", src: "assets/work/sakin/10-beans.webp", alt: "Barista scooping coffee beans into a green Sakin pouch" },
      { type: "image", src: "assets/work/sakin/11-instagram.webp", alt: "Sakin Instagram profile with highlight covers" },
      { type: "quote", text: "Stillness, served by the cup." },
      { type: "image", src: "assets/work/sakin/12-two-cups.webp", alt: "Green and brown Sakin takeaway cups" },
      { type: "image", src: "assets/work/sakin/13-cups-pouches.webp", alt: "Sakin paper cups and coffee pouches" },
      { type: "image", src: "assets/work/sakin/14-stationery.webp", alt: "Full Sakin application set — apron, cups, carrier, bags and stickers" },
      { type: "image", src: "assets/work/sakin/15-hands.webp", alt: "Hands passing a Sakin cup and coffee pouch" },
      { type: "image", src: "assets/work/sakin/16-paper-bags.webp", alt: "Green and cream Sakin paper shopping bags" },
      { type: "image", src: "assets/work/sakin/17-cards.webp", alt: "Sakin business cards in green and cream" },
      { type: "image", src: "assets/work/sakin/18-menu.webp", alt: "Sakin menus beside a cup of coffee" },
      { type: "text", label: "Target Group", text: ["Specialty coffee drinkers who treat coffee as a pause in the day — people looking for a quiet, considered place rather than a quick stop."] },
      { type: "image", src: "assets/work/sakin/19-chair-carrier.webp", alt: "Sakin cup carrier on a dark green chair" },
    ],
    credits: [{ role: 'Branding & packaging', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'melh',
    name: 'Melh',
    tagline: 'Where heritage meets today’s flavours.',
    category: 'Brand Identity',
    year: 2025,
    accent: '#5c212b',
    cover: 'assets/work/melh/bag-set.webp',
    theme: {
      fonts: 'Gloock&family=Gilda+Display',
      display: '"Gloock", serif', body: '"Gilda Display", serif',
      weight: 400, track: '0', upper: true, bodySize: 1.05,
      bg: '#E6D6C8', fg: '#5C212B', muted: '#8A5A5F', line: 'rgba(92,33,43,.2)', panel: '#5C212B', panelFg: '#E6D6C8',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Visual identity, illustration, packaging, social media, logo animation',
      Role: 'Brand designer',
      Industry: 'Restaurant — Saudi Arabia',
      Year: '2025',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["MELH (مِلح — “salt”) is a Saudi restaurant inspired by the richness of Saudi heritage, created to bring people together through food that feels modern yet deeply rooted in tradition.", "Salt — a symbol of flavour, warmth and connection — gives the brand its name."] },
      { type: "image", src: "assets/work/melh/logo-light.webp", alt: "Melh bilingual logo in salt red on sand" },
      { type: "image", src: "assets/work/melh/logo-dark.webp", alt: "Melh bilingual logo in sand on salt red" },
      { type: "video", src: "assets/work/melh/logo-reveal.mp4", poster: "assets/work/melh/logo-reveal-poster.webp", alt: "Animation of the Melh Arabic calligraphy being drawn, followed by the Latin wordmark" },
      { type: "text", label: "Concept", text: ["The identity draws on traditional Sadu weaving and Saudi architecture: a bold geometric pattern, a lighter pattern of palms and arched doorways, and a round م monogram used as a stamp."] },
      { type: "image", src: "assets/work/melh/pattern-sadu.webp", alt: "Melh geometric pattern inspired by Sadu weaving, in sand on red" },
      { type: "image", src: "assets/work/melh/pattern-palm.webp", alt: "Melh secondary pattern of palms and arched doorways, in red on sand" },
      { type: "image", src: "assets/work/melh/bag-set.webp", alt: "Melh patterned takeaway bag, cup and burger tray" },
      { type: "image", src: "assets/work/melh/storefront.webp", alt: "Melh storefront with patterned panel, menu board and takeaway bag" },
      { type: "image", src: "assets/work/melh/takeaway-box.webp", alt: "Hands holding a patterned Melh takeaway box" },
      { type: "image", src: "assets/work/melh/social.webp", alt: "Three Melh Instagram posts featuring burgers and guests" },
      { type: "text", label: "Mood & Tone", text: ["Earthy and warm — salt red, sand and charcoal, finished with a refined, contemporary touch so the cultural references feel current."] },
      { type: "image", src: "assets/work/melh/burger-box.webp", alt: "Melh burger box and cup on a wooden tray" },
      { type: "image", src: "assets/work/melh/menu-flat.webp", alt: "Melh menu laid flat with patterned cups and a monogram coaster" },
      { type: "image", src: "assets/work/melh/chair.webp", alt: "Melh bag and cups on a folding chair" },
      { type: "image", src: "assets/work/melh/fast-food.webp", alt: "Melh patterned box, cup and burger wrap on a wooden tray" },
      { type: "image", src: "assets/work/melh/menu-table.webp", alt: "Melh menu on a red gingham table with coffee and a croissant" },
      { type: "image", src: "assets/work/melh/table-burger.webp", alt: "Burger and fries on a Melh tray mat in a restaurant" },
      { type: "text", label: "Target Group", text: ["Families and friends in Saudi Arabia looking for fast, casual food with a local soul."] },
      { type: "image", src: "assets/work/melh/staff-phone.webp", alt: "Melh staff member slipping a phone with the Melh profile into an apron pocket" },
    ],
    credits: [{ role: 'Branding & animation', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'cyclopean',
    name: 'Cyclopean',
    tagline: 'A sushi brand with a modern edge — relax, unwind, dine.',
    category: 'Brand Identity',
    year: 2024,
    accent: '#D0141E',
    cover: 'assets/work/cyclopean/04-containers.webp',
    theme: {
      fonts: 'Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;500',
      display: '"Dela Gothic One", sans-serif', body: '"Zen Kaku Gothic New", sans-serif',
      weight: 400, track: '0.01em', upper: true, bodySize: 0.95,
      bg: '#0D0D0D', fg: '#F2EDEC', muted: '#8E8686', line: 'rgba(242,237,236,.14)', panel: '#D0141E', panelFg: '#FFFFFF',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Logo, logo animation, packaging, stationery, signage, social media',
      Role: 'Brand designer',
      Industry: 'Sushi restaurant',
      Year: '2024',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["Cyclopean is a sushi brand that blends authentic Japanese essence with a modern, approachable feel.", "The identity needed to signal quality while appealing to a wide audience of sushi lovers."] },
      { type: "video", src: "assets/work/cyclopean/02-logo-anim.mp4", poster: "assets/work/cyclopean/02-logo-anim-poster.webp", alt: "Animation of the Cyclopean logo forming over red Japanese type" },
      { type: "text", label: "Concept", text: ["The logo turns a pair of chopsticks holding a single piece of sushi into the “O” of CYCLOPEAN — one eye, one bite.", "Behind it, the katakana word リラックス (“relax”) repeats as a bold type texture across boxes, wraps, menus and posters."] },
      { type: "image", src: "assets/work/cyclopean/03-check.webp", alt: "Cyclopean check presenter with the katakana type pattern" },
      { type: "image", src: "assets/work/cyclopean/04-containers.webp", alt: "Stacked Cyclopean food containers with red and black sleeves" },
      { type: "image", src: "assets/work/cyclopean/05-box.webp", alt: "Black Cyclopean food box with the red brush-stroke band" },
      { type: "image", src: "assets/work/cyclopean/06-noodle-box.webp", alt: "Black Cyclopean noodle box with chopsticks" },
      { type: "image", src: "assets/work/cyclopean/07-chopsticks.webp", alt: "Red Cyclopean chopstick sleeve printed with katakana" },
      { type: "image", src: "assets/work/cyclopean/08-clear-box.webp", alt: "Clear sushi box wrapped in a Cyclopean sleeve" },
      { type: "video", src: "assets/work/cyclopean/09-strip.mp4", poster: "assets/work/cyclopean/09-strip-poster.webp", alt: "Animated strip of red katakana characters" },
      { type: "text", label: "Mood & Tone", text: ["A strict three-colour system: Cyclopean red for energy, deep black for a premium, after-dark feel, and wisp pink to soften it.", "Type stays clean and modern, so the Japanese texture does the talking."] },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#D0141E', name: 'Cyclopean red', pct: 40 },
        { hex: '#0D0D0D', name: 'Black', pct: 45 },
        { hex: '#F4D9D6', name: 'Wisp pink', pct: 15 },
      ] },
      { type: "image", src: "assets/work/cyclopean/10-apron.webp", alt: "Black Cyclopean apron with the red band, a menu board and chopsticks" },
      { type: "image", src: "assets/work/cyclopean/11-bag.webp", alt: "Black and red Cyclopean paper bag on a café table" },
      { type: "image", src: "assets/work/cyclopean/12-sign.webp", alt: "Illuminated Cyclopean sign on a building facade" },
      { type: "image", src: "assets/work/cyclopean/13-window.webp", alt: "Cyclopean logo on a restaurant window" },
      { type: "quote", text: "Japanese essence, modern appetite." },
      { type: "image", src: "assets/work/cyclopean/14-posters.webp", alt: "Three Cyclopean posters with sushi photography in a subway station" },
      { type: "image", src: "assets/work/cyclopean/15-cards.webp", alt: "Cyclopean square business cards with katakana pattern" },
      { type: "image", src: "assets/work/cyclopean/16-stationery.webp", alt: "Cyclopean envelope, business card and pink katakana pattern" },
      { type: "text", label: "Target Group", text: ["Sushi lovers who want quality without formality — dine-in guests and takeaway customers alike."] },
      { type: "image", src: "assets/work/cyclopean/17-sushi.webp", alt: "Sushi platter wrapped with a black Cyclopean katakana band" },
    ],
    credits: [{ role: 'Brand identity', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'eman-hijab',
    name: 'Eman Hijab',
    tagline: 'Where faith meets fashion.',
    category: 'Brand Identity',
    year: 2024,
    accent: '#23506C',
    cover: 'assets/work/eman-hijab/advertisement-wall-mockup-1.webp',
    theme: {
      fonts: 'Cormorant+Garamond:ital,wght@0,500;1,400&family=Jost:wght@400;500',
      display: '"Cormorant Garamond", serif', body: '"Jost", sans-serif',
      weight: 500, track: '0.06em', upper: true, bodySize: 0.95,
      bg: '#F5F7F9', fg: '#1E4660', muted: '#7D93A3', line: 'rgba(30,70,96,.16)', panel: '#23506C', panelFg: '#F5F7F9',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Arabic calligraphic logo, logo animation, packaging, tags, digital',
      Role: 'Brand designer',
      Industry: 'Modest fashion',
      Year: '2024',
    },
    blocks: [
      { type: "image", src: "assets/work/eman-hijab/artboard-4.webp", alt: "Eman Arabic calligraphic logo in white on petrol blue" },
      { type: "text", label: "Overview", text: ["Eman is a modest-fashion label for women who want their hijab to feel stylish without compromise.", "Its collections range from casual everyday pieces to elegant evening wear, made in luxurious fabrics."] },
      { type: "video", src: "assets/work/eman-hijab/logo-anim.mp4", poster: "assets/work/eman-hijab/logo-anim-poster.webp", alt: "Animation of the Eman calligraphic logo being drawn", blend: true },
      { type: "text", label: "Concept", text: ["The identity is built on a flowing Arabic calligraphic mark in petrol blue.", "Its strokes are large and fluid enough to work as a graphic pattern, so fragments of the letters wrap tags, boxes, bags and screens."] },
      { type: "image", src: "assets/work/eman-hijab/01-free-tote-bag-mockup.webp", alt: "Petrol-blue Eman tote bag with the white calligraphic logo" },
      { type: "image", src: "assets/work/eman-hijab/mockup.webp", alt: "Eman business cards on soft fabric" },
      { type: "image", src: "assets/work/eman-hijab/289.webp", alt: "Eman website and mobile shop screens" },
      { type: "image", src: "assets/work/eman-hijab/mockup1.webp", alt: "Stacked Eman boxes printed with fragments of the calligraphy" },
      { type: "image", src: "assets/work/eman-hijab/replace-this-screen1111211110112111111.webp", alt: "Navy Eman swing tag on white fabric" },
      { type: "image", src: "assets/work/eman-hijab/psd-clothes-hanger-logo-mockups-1.webp", alt: "Eman logo engraved on wooden clothes hangers" },
      { type: "images", src: ["assets/work/eman-hijab/free-square-box-mockup.webp", "assets/work/eman-hijab/reusable-bag-mockup.webp", "assets/work/eman-hijab/shopping-bag-on-street-mockup.webp"], alt: ["Square Eman box on dark bark", "Eman canvas tote hanging on a hook", "White Eman shopping bag on a pavement"] },
      { type: "text", label: "Mood & Tone", text: ["Calm, confident and feminine — petrol blue on soft white, with generous space and a light touch."] },
      { type: "quote", text: "Style, without compromise." },
      { type: "image", src: "assets/work/eman-hijab/app-icon-mockup-3x.webp", alt: "Eman app icon on an iPhone home screen" },
      { type: "image", src: "assets/work/eman-hijab/281-tag-mockup.webp", alt: "Eman swing tags on a canvas tote" },
      { type: "image", src: "assets/work/eman-hijab/65757.webp", alt: "White Eman mailer bags printed with the calligraphic mark" },
      { type: "image", src: "assets/work/eman-hijab/5079096.webp", alt: "Round Eman stickers in petrol blue and white" },
      { type: "image", src: "assets/work/eman-hijab/bag.webp", alt: "White Eman shopping bag with blue calligraphy fragments" },
      { type: "image", src: "assets/work/eman-hijab/coat-hanger.webp", alt: "White blazers on hangers with Eman neck labels" },
      { type: "image", src: "assets/work/eman-hijab/fabric-in-box-mockup.webp", alt: "Eman gift box with patterned tissue paper" },
      { type: "image", src: "assets/work/eman-hijab/free-photorealistic-bag-mockup.webp", alt: "Eman fabric bag with a navy ribbon" },
      { type: "text", label: "Target Group", text: ["Hijab-wearing women who care about fabric, fit and style, from daily wear to special occasions."] },
      { type: "image", src: "assets/work/eman-hijab/logo-mockup-058.webp", alt: "Eman logo printed on textured paper" },
      { type: "image", src: "assets/work/eman-hijab/mockup-3.webp", alt: "Three stacked Eman shipping boxes" },
    ],
    credits: [{ role: 'Brand identity', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'cozy-cup',
    name: 'Cozy Cup',
    tagline: 'A neighbourhood café with a touch of nature.',
    category: 'Brand Identity',
    year: 2024,
    accent: '#496B58',
    cover: 'assets/work/cozy-cup/01-hero.webp',
    theme: {
      fonts: 'Fraunces:opsz,wght,SOFT@9..144,400;9..144,800,100&family=Montserrat:ital,wght@0,400;0,500;1,400',
      display: '"Fraunces", serif', body: '"Montserrat", sans-serif',
      weight: 800, track: '-0.02em', upper: false, bodySize: 0.92,
      bg: '#F1E6E5', fg: '#3F5E4D', muted: '#7E8C83', line: 'rgba(63,94,77,.18)', panel: '#496B58', panelFg: '#F1E6E5',
    },
    type: 'TODO',                // TODO: 'Client project — [Country]' or 'Self-initiated concept' (not shown while TODO)
    client: '',                  // optional client name, shown only when filled
    info: {
      Scope: 'Logo, logo animation, icon, signage, cups, social media',
      Role: 'Brand designer',
      Industry: 'Coffee shop',
      Year: '2024',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["Cozy Cup is a neighbourhood coffee shop built around warmth, comfort and a touch of nature.", "The identity had to feel as welcoming as the space itself — soft, friendly and easy to recognise on a cup, a sign or a feed."] },
      { type: "video", src: "assets/work/cozy-cup/02-logo-reveal.mp4", poster: "assets/work/cozy-cup/02-logo-reveal-poster.webp", alt: "Animation of the Cozy Cup logo appearing", blend: true },
      { type: "image", src: "assets/work/cozy-cup/03-logo-grid.webp", alt: "Cozy Cup logo versions in green and blush" },
      { type: "text", label: "Concept", text: ["A rounded, playful wordmark and a single “c” icon with a leaf-like tip bring the shop’s plants and cozy interior into the brand."] },
      { type: "image", src: "assets/work/cozy-cup/04-banner.webp", alt: "Cozy Cup outdoor banner with an iced coffee" },
      { type: "images", src: ["assets/work/cozy-cup/05-cup.webp", "assets/work/cozy-cup/06-sign.webp"], alt: ["Iced coffee in a Cozy Cup branded cup", "Round green Cozy Cup hanging sign"] },
      { type: "video", src: "assets/work/cozy-cup/07-social.mp4", poster: "assets/work/cozy-cup/07-social-poster.webp", alt: "Animated Cozy Cup Instagram posts" },
      { type: "images", src: ["assets/work/cozy-cup/08-cups-stack.webp", "assets/work/cozy-cup/09-cup-hands.webp"], alt: ["Stacked Cozy Cup paper cups with the c icon", "Hands holding a Cozy Cup paper cup"] },
      { type: "video", src: "assets/work/cozy-cup/10-icon.mp4", poster: "assets/work/cozy-cup/10-icon-poster.webp", alt: "Animation of the Cozy Cup c icon", blend: true },
      { type: "text", label: "Mood & Tone", text: ["Relaxed and inviting — deep green and soft blush, with warm light and greenery in the imagery to suggest calm and freshness."] },
      { type: "video", src: "assets/work/cozy-cup/11-type.mp4", poster: "assets/work/cozy-cup/11-type-poster.webp", alt: "Animated Cozy Cup typography sheet" },
      { type: "quote", text: "Every sip, a new journey." },
      { type: "image", src: "assets/work/cozy-cup/12-posters.webp", alt: "Three Cozy Cup posters on an outdoor wall" },
      { type: "text", label: "Target Group", text: ["Locals looking for a calm place to slow down — friends meeting for coffee, people working remotely, and regulars on their daily stop."] },
      { type: "image", src: "assets/work/cozy-cup/13-brick-sign.webp", alt: "Cozy Cup sign on a brick building" },
    ],
    credits: [{ role: 'Brand identity', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'logofolio-26',
    name: 'Logotypes & Marks',
    tagline: 'Unofficial redesigns of existing brands — twenty logos, recognised among the Top 10 at LogoJulio 2026.',
    category: 'Logo Design',
    year: 2026,
    accent: '#111111',
    cover: 'assets/work/logofolio/00-title.webp',
    coverNatural: true,         // show the cover at its own shape (no cropping)
    thumb: 'assets/work/logofolio/00-thumb.webp',   // image used on the home page
    noFloat: true,              // keep out of the welcome-screen images
    theme: {
      fonts: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400',
      display: '"Bodoni Moda", serif', body: '"Inter Tight", sans-serif',
      weight: 400, track: '0.02em', upper: true, bodySize: 1,
      bg: '#F2F2F2', fg: '#111111', muted: '#6B6B6B', line: 'rgba(17,17,17,.14)', panel: '#111111', panelFg: '#F2F2F2',
    },
    type: 'Self-initiated — LogoJulio 2026',
    info: {
      Scope: '20 bilingual logo redesigns',
      Role: 'Logo designer',
      Recognition: 'LogoJulio 2026 — Top 10',
      Year: '2026',
    },
    blocks: [
      { type: "text", label: "Overview", text: ["Twenty unofficial redesigns of existing brands, created for LogoJulio 2026 — an international challenge that invites designers to reinterpret well-known identities."] },
      { type: "text", label: "Concept", text: ["Each redesign started from the essence of the original brand and pushed it towards clarity, simplicity and timeless form, with Arabic and English logotypes drawn side by side."] },
      { type: "image", src: "assets/work/logofolio/01-sednaoui.webp", alt: "Unofficial bilingual logo redesign for Sednaoui" },
      { type: "image", src: "assets/work/logofolio/02-kiriazi.webp", alt: "Unofficial bilingual logo redesign for Kiriazi" },
      { type: "image", src: "assets/work/logofolio/03-groppi.webp", alt: "Unofficial bilingual logo redesign for Groppi" },
      { type: "image", src: "assets/work/logofolio/04-elarosa.webp", alt: "Unofficial bilingual logo redesign for Elarosa Tea" },
      { type: "image", src: "assets/work/logofolio/05-misr.webp", alt: "Unofficial bilingual logo redesign for Misr Spinning & Weaving" },
      { type: "image", src: "assets/work/logofolio/06-orman.webp", alt: "Unofficial bilingual logo redesign for Orman" },
      { type: "image", src: "assets/work/logofolio/07-tawheed.webp", alt: "Unofficial bilingual logo redesign for Tawheed & Nour" },
      { type: "image", src: "assets/work/logofolio/08-haraj.webp", alt: "Unofficial bilingual logo redesign for Haraj" },
      { type: "image", src: "assets/work/logofolio/09-danube.webp", alt: "Unofficial bilingual logo redesign for Danube" },
      { type: "image", src: "assets/work/logofolio/11-shawarma.webp", alt: "Unofficial bilingual logo redesign for Shawarma House" },
      { type: "image", src: "assets/work/logofolio/13-raydan.webp", alt: "Unofficial bilingual logo redesign for Raydan" },
      { type: "image", src: "assets/work/logofolio/15-cleopatra.webp", alt: "Unofficial bilingual logo redesign for Ceramica Cleopatra" },
      { type: "image", src: "assets/work/logofolio/16-danube.webp", alt: "Unofficial bilingual logo redesign for Danube (alternative)" },
      { type: "image", src: "assets/work/logofolio/17-groppi.webp", alt: "Unofficial bilingual logo redesign for Groppi (alternative)" },
      { type: "image", src: "assets/work/logofolio/18-juhayna.webp", alt: "Unofficial bilingual logo redesign for Juhayna" },
      { type: "image", src: "assets/work/logofolio/20-omar-effendi.webp", alt: "Unofficial bilingual logo redesign for Omar Effendi" },
      { type: "image", src: "assets/work/logofolio/21-tamimi.webp", alt: "Unofficial bilingual logo redesign for Tamimi Markets" },
      { type: "image", src: "assets/work/logofolio/23-rashidi.webp", alt: "Unofficial bilingual logo redesign for ElRashidi El Mizan" },
      { type: "text", label: "Mood & Tone", text: ["A restrained black-and-white presentation, so the letterforms and marks speak for themselves."] },
      { type: "image", src: "assets/work/logofolio/24-all.webp", alt: "All LogoJulio 2026 logo redesigns on one board" },
      { type: "text", label: "Outcome", text: ["Recognised among the Top 10 participants of LogoJulio 2026. Sharing ideas alongside such a talented community made the experience truly memorable."] },
      { type: "image", src: "assets/work/logofolio/25-thanks.webp", alt: "Closing board — Thanks you / شكراً" },
    ],
    credits: [{ role: 'Logo design', name: 'Mohamed Zaky' }],
  },
];

/* How many projects (from the top of the list) appear in "Selected work".
   Every project still appears in "All work". */
window.FEATURED = 4;

/* =========================================================
   SITE — numbers and blocks on the home page (single source).
   A stat with no value is hidden. Run `node scripts/build.mjs`
   after editing so the static HTML shows the same values.
   ========================================================= */
window.SITE = {
  stats: [
    { value: 6, suffix: '+', label: 'Years in design' },
    { value: 5, suffix: '+', label: 'Countries' },
    { prefix: 'Top ', value: 10, label: 'LogoJulio 2026 — logo redesign challenge', href: 'project.html?p=logofolio-26' },
  ],
  // Clients & testimonials stay hidden until real content is added here.
  clients: [],        // e.g. { name: 'Brand', logo: 'assets/clients/brand.svg' }
  testimonials: [],   // e.g. { quote: '…', name: 'Name', role: 'Founder, Brand' }
};
