/* =========================================================
   PROJECTS — the single place to edit your work.
   Each project gets its own case study page: project.html?p=<slug>
   Put a project's images in assets/work/<slug>/

   Project fields
   - slug, name, tagline, year, cover, accent (card colour)
   - info: the table under the title, e.g. { Scope: '...', Role: '...', Client: '...' }
   - credits: [{ role, name }]
   - blocks: the case study, top to bottom. Block types:

     { type: 'text', label: 'The story', text: ['Paragraph one', 'Paragraph two'] }
     { type: 'quote', text: 'A big italic line that breaks the rhythm.' }
     { type: 'image', src: 'assets/work/x/01.jpg', board: true }   board = light frame like a presentation slide
     { type: 'images', src: ['a.jpg', 'b.jpg', 'c.jpg'] }           2–4 images side by side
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
    info: {
      Scope: 'Logo (Arabic + Latin wordmark, winged gazelle mark), visual identity, packaging, social media',
      Role: 'Brand designer',
      Industry: 'Equestrian leather goods',
      Year: '2026',
    },
    blocks: [
      { type: 'text', label: 'The brand', text: [
        'GHAZL (غَزْل) is a leather goods brand for equestrians and their horses: riding boots, gloves, bridles and the gear around them.',
        'The identity presents these pieces as refined everyday objects, not just sports equipment.',
      ] },
      { type: 'image', src: 'assets/work/ghazl/00-logo.webp' },
      { type: 'text', label: 'Concept', text: [
        'The name carries two meanings: “ghazl” is the Arabic word for spinning and stitching thread, and “gazelle” gives the winged gazelle mark.',
        'Thread and motion come together in one symbol, with the tagline Elegance Unbound. The mark appears embossed in leather and sealed in wax, so the identity feels crafted, not printed.',
      ] },
      { type: 'image', src: 'assets/work/ghazl/06.webp' },
      { type: 'image', src: 'assets/work/ghazl/14.webp' },
      { type: 'video', src: 'assets/work/ghazl/anim-cards.mp4', poster: 'assets/work/ghazl/anim-cards-poster.webp' },
      { type: 'quote', text: 'Built on a different kind of bond.' },
      { type: 'image', src: 'assets/work/ghazl/08.webp' },
      { type: 'image', src: 'assets/work/ghazl/09.webp' },
      { type: 'video', src: 'assets/work/ghazl/anim-colors.mp4', poster: 'assets/work/ghazl/anim-colors-poster.webp' },
      { type: 'text', label: 'Mood & tone', text: [
        'Warm, quiet and confident. Deep espresso and chocolate browns, forest green and sand, with brass touches.',
        'Imagery follows a classic lifestyle direction — club interiors, leather objects, first light — instead of stable scenes.',
      ] },
      { type: 'image', src: 'assets/work/ghazl/13.webp' },
      { type: 'image', src: 'assets/work/ghazl/04.webp' },
      { type: 'image', src: 'assets/work/ghazl/03.webp' },
      { type: 'image', src: 'assets/work/ghazl/10.webp' },
      { type: 'text', label: 'Audience', text: [
        'Riders and equestrian-minded buyers who value craftsmanship and heritage, and who want their gear to look as good off the horse as on it.',
      ] },
      { type: 'image', src: 'assets/work/ghazl/12.webp' },
      { type: 'image', src: 'assets/work/ghazl/01.webp' },
      { type: 'image', src: 'assets/work/ghazl/02.webp' },
      { type: 'image', src: 'assets/work/ghazl/05.webp' },
    ],
    credits: [{ role: 'Brand identity, packaging, art direction', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'sakin',
    name: 'Sakin',
    tagline: 'More than coffee. Find your calm.',
    category: 'Branding & Packaging',
    year: 2026,
    accent: '#404b3a',
    cover: 'assets/work/sakin/03-chair-bag.webp',
    theme: {
      fonts: 'Marcellus&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400',
      display: '"Marcellus", serif', body: '"Cormorant Garamond", serif',
      weight: 400, track: '0.04em', upper: true, bodySize: 1.15,
      bg: '#0B0C0A', fg: '#E3DDCB', muted: '#8F8B7C', line: 'rgba(227,221,203,.16)', panel: '#2F3A2E', panelFg: '#E3DDCB',
    },
    info: {
      Deliverables: 'Logo, bilingual typography, calligraphy, colour palette, packaging, cups, bags, menus, social media',
      Role: 'Brand designer',
      Industry: 'Specialty coffee',
      Year: '2026',
    },
    blocks: [
      { type: 'text', label: 'The brand', text: [
        'SAKIN is a specialty coffee branding project centered around the idea of calm, presence, and the ritual of coffee.',
        'The project develops a complete visual identity system: logo design, bilingual Arabic and English typography, calligraphy, colour palette, packaging, coffee cups, takeaway bags, menus, social media and brand applications.',
      ] },
      { type: 'image', src: 'assets/work/sakin/01-envelope.webp' },
      { type: 'text', label: 'Concept', text: [
        'Inspired by the Arabic concept of “ساكن” — still, calm — the identity translates stillness and intentional moments into a dark, refined visual language.',
      ] },
      { type: 'image', src: 'assets/work/sakin/02-intro.webp' },
      { type: 'image', src: 'assets/work/sakin/03-chair-bag.webp' },
      { type: 'image', src: 'assets/work/sakin/04-falling-bags.webp' },
      { type: 'image', src: 'assets/work/sakin/05-tray.webp' },
      { type: 'image', src: 'assets/work/sakin/06-logo-construction.webp' },
      { type: 'text', label: 'Colour & type', text: [
        'Deep forest green, warm cream, muted brown, and subtle gold create a grounded and sophisticated atmosphere.',
        'The combination of elegant serif typography and distinctive Arabic calligraphy gives the brand a strong cultural character.',
      ] },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#2F3A2E', name: 'Forest', pct: 45 },
        { hex: '#E3DDCB', name: 'Cream', pct: 30 },
        { hex: '#5B4434', name: 'Roast', pct: 15 },
        { hex: '#B49A63', name: 'Gold', pct: 10 },
      ] },
      { type: 'image', src: 'assets/work/sakin/07-espresso.webp' },
      { type: 'image', src: 'assets/work/sakin/08-stool.webp' },
      { type: 'image', src: 'assets/work/sakin/09-stories.webp' },
      { type: 'image', src: 'assets/work/sakin/10-beans.webp' },
      { type: 'image', src: 'assets/work/sakin/11-instagram.webp' },
      { type: 'quote', text: 'More than coffee. Find your calm.' },
      { type: 'image', src: 'assets/work/sakin/12-two-cups.webp' },
      { type: 'image', src: 'assets/work/sakin/13-cups-pouches.webp' },
      { type: 'image', src: 'assets/work/sakin/14-stationery.webp' },
      { type: 'image', src: 'assets/work/sakin/15-hands.webp' },
      { type: 'image', src: 'assets/work/sakin/16-paper-bags.webp' },
      { type: 'image', src: 'assets/work/sakin/17-cards.webp' },
      { type: 'image', src: 'assets/work/sakin/18-menu.webp' },
      { type: 'text', label: 'The result', text: [
        'Developed as a cohesive specialty coffee identity, SAKIN blends contemporary Saudi character with cinematic art direction, tactile materials, and understated hospitality branding to create a quiet and memorable experience.',
      ] },
      { type: 'image', src: 'assets/work/sakin/19-chair-carrier.webp' },
    ],
    credits: [{ role: 'Branding & packaging', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'melh',
    name: 'Melh',
    tagline: 'Where heritage meets today’s flavors.',
    category: 'Restaurant Branding',
    year: 2025,
    accent: '#5c212b',
    cover: 'assets/work/melh/bag-set.webp',
    theme: {
      fonts: 'Gloock&family=Gilda+Display',
      display: '"Gloock", serif', body: '"Gilda Display", serif',
      weight: 400, track: '0', upper: true, bodySize: 1.05,
      bg: '#E6D6C8', fg: '#5C212B', muted: '#8A5A5F', line: 'rgba(92,33,43,.2)', panel: '#5C212B', panelFg: '#E6D6C8',
    },
    info: {
      Deliverables: 'Visual identity, illustration, packaging, social media design, logo animation',
      Role: 'Branding & animation',
      Industry: 'Restaurant',
      Location: 'Saudi Arabia',
    },
    blocks: [
      { type: 'text', label: 'The brand', text: [
        'MELH, inspired by the richness of Saudi heritage, was created to redefine modern dining by blending cultural authenticity with contemporary flavors.',
        'Carrying the timeless essence of “salt” — a symbol of flavor, warmth, and connection — MELH brings people together through food that feels modern yet deeply rooted in tradition.',
      ] },
      { type: 'image', src: 'assets/work/melh/logo-light.webp' },
      { type: 'image', src: 'assets/work/melh/logo-dark.webp' },
      { type: 'video', src: 'assets/work/melh/logo-reveal.mp4', poster: 'assets/work/melh/logo-reveal-poster.webp' },
      { type: 'text', label: 'Identity', text: [
        'The visual identity draws inspiration from traditional Sadu patterns and earthy tones, reflecting strong cultural roots while embracing a refined, contemporary aesthetic.',
        'This harmony between heritage and innovation makes MELH a unique culinary destination.',
      ] },
      { type: 'image', src: 'assets/work/melh/pattern-sadu.webp' },
      { type: 'image', src: 'assets/work/melh/pattern-palm.webp' },
      { type: 'image', src: 'assets/work/melh/bag-set.webp' },
      { type: 'image', src: 'assets/work/melh/storefront.webp' },
      { type: 'image', src: 'assets/work/melh/takeaway-box.webp' },
      { type: 'image', src: 'assets/work/melh/social.webp' },
      { type: 'quote', text: 'Where Saudi tradition meets today’s flavors.' },
      { type: 'image', src: 'assets/work/melh/burger-box.webp' },
      { type: 'image', src: 'assets/work/melh/menu-flat.webp' },
      { type: 'image', src: 'assets/work/melh/chair.webp' },
      { type: 'image', src: 'assets/work/melh/fast-food.webp' },
      { type: 'image', src: 'assets/work/melh/menu-table.webp' },
      { type: 'image', src: 'assets/work/melh/table-burger.webp' },
      { type: 'text', label: 'More than a restaurant', text: [
        'More than just a restaurant, MELH is where Saudi tradition meets today’s flavors — creating shared moments seasoned with authenticity.',
      ] },
      { type: 'image', src: 'assets/work/melh/staff-phone.webp' },
    ],
    credits: [{ role: 'Branding & animation', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'logofolio-26',
    name: 'Logotypes & Marks',
    tagline: '20 logo redesigns created during LogoJulio 2026 — recognised among the Top 10 participants.',
    category: 'Logo Design',
    year: 2026,
    accent: '#111111',
    cover: 'assets/work/logofolio/00-title.webp',
    coverNatural: true,         // show the cover at its own shape (no cropping)
    thumb: 'assets/work/logofolio/00-thumb.webp',   // image used on the home page
    theme: {
      fonts: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400',
      display: '"Bodoni Moda", serif', body: '"Inter Tight", sans-serif',
      weight: 400, track: '0.02em', upper: true, bodySize: 1,
      bg: '#F2F2F2', fg: '#111111', muted: '#6B6B6B', line: 'rgba(17,17,17,.14)', panel: '#111111', panelFg: '#F2F2F2',
    },
    info: {
      Project: 'LogoJulio 2026 — international logo redesign challenge',
      Scope: '20 bilingual logo redesigns',
      Recognition: 'Top 10 participants',
      Year: '2026',
    },
    blocks: [
      { type: 'text', label: 'The challenge', text: [
        'LogoJulio 2026 is an international logo redesign challenge that brings together designers from around the world to reinterpret existing brands through thoughtful visual identity.',
        'This collection features 20 selected logo redesigns, created across a variety of industries with a focus on clarity, functionality, and timeless brand design.',
      ] },
      { type: 'text', label: 'The approach', text: [
        'Each identity was reimagined with a focus on strategic thinking, simplicity, functionality and timeless design — while respecting the essence of the original brand.',
      ] },
      { type: 'image', src: 'assets/work/logofolio/01-sednaoui.webp' },
      { type: 'image', src: 'assets/work/logofolio/03-groppi.webp' },
      { type: 'image', src: 'assets/work/logofolio/04-elarosa.webp' },
      { type: 'image', src: 'assets/work/logofolio/05-misr.webp' },
      { type: 'image', src: 'assets/work/logofolio/06-orman.webp' },
      { type: 'image', src: 'assets/work/logofolio/07-tawheed.webp' },
      { type: 'image', src: 'assets/work/logofolio/08-haraj.webp' },
      { type: 'image', src: 'assets/work/logofolio/09-danube.webp' },
      { type: 'image', src: 'assets/work/logofolio/11-shawarma.webp' },
      { type: 'image', src: 'assets/work/logofolio/13-raydan.webp' },
      { type: 'image', src: 'assets/work/logofolio/15-cleopatra.webp' },
      { type: 'image', src: 'assets/work/logofolio/16-danube.webp' },
      { type: 'image', src: 'assets/work/logofolio/17-groppi.webp' },
      { type: 'image', src: 'assets/work/logofolio/18-juhayna.webp' },
      { type: 'image', src: 'assets/work/logofolio/20-omar-effendi.webp' },
      { type: 'image', src: 'assets/work/logofolio/21-tamimi.webp' },
      { type: 'image', src: 'assets/work/logofolio/23-rashidi.webp' },
      { type: 'quote', text: 'Recognised among the Top 10 participants.' },
      { type: 'image', src: 'assets/work/logofolio/24-all.webp' },
      { type: 'text', label: 'Reflection', text: [
        'It was a pleasure to be part of this challenge, and I’m grateful to have my work recognized among the Top 10 participants. Sharing ideas and creativity alongside such a talented community made the experience truly memorable.',
      ] },
      { type: 'image', src: 'assets/work/logofolio/25-thanks.webp' },
    ],
    credits: [{ role: 'Logo design', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'cozy-cup',
    name: 'Cozy Cup',
    tagline: 'A café shop with a touch of nature.',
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
    info: {
      Scope: 'Logo, logo animation, icon, typography, signage, cups, social media, posters',
      Role: 'Brand designer',
      Industry: 'Coffee shop',
      Year: '2024',
    },
    blocks: [
      { type: 'text', label: 'The brand', text: [
        'Cozy Cup is a coffee shop that creates a warm and inviting atmosphere for its customers. The aroma of freshly brewed coffee fills the air, creating a comforting and inviting ambiance.',
        'The shop’s interior is designed with cozy seating arrangements and warm lighting, further enhancing the sense of relaxation and comfort.',
      ] },
      { type: 'video', src: 'assets/work/cozy-cup/02-logo-reveal.mp4', poster: 'assets/work/cozy-cup/02-logo-reveal-poster.webp', blend: true },
      { type: 'image', src: 'assets/work/cozy-cup/03-logo-grid.webp' },
      { type: 'text', label: 'A touch of nature', text: [
        'The presence of plants in the space adds a touch of nature, bringing a sense of tranquility and freshness to the environment — and a more calming atmosphere.',
      ] },
      { type: 'image', src: 'assets/work/cozy-cup/04-banner.webp' },
      { type: 'images', src: ['assets/work/cozy-cup/05-cup.webp', 'assets/work/cozy-cup/06-sign.webp'] },
      { type: 'video', src: 'assets/work/cozy-cup/07-social.mp4', poster: 'assets/work/cozy-cup/07-social-poster.webp' },
      { type: 'images', src: ['assets/work/cozy-cup/08-cups-stack.webp', 'assets/work/cozy-cup/09-cup-hands.webp'] },
      { type: 'video', src: 'assets/work/cozy-cup/10-icon.mp4', poster: 'assets/work/cozy-cup/10-icon-poster.webp', blend: true },
      { type: 'video', src: 'assets/work/cozy-cup/11-type.mp4', poster: 'assets/work/cozy-cup/11-type-poster.webp' },
      { type: 'quote', text: 'Every sip, a new journey.' },
      { type: 'image', src: 'assets/work/cozy-cup/12-posters.webp' },
      { type: 'text', label: 'The result', text: [
        'Together, the aroma of coffee, the cozy decor, and the natural touch of the plants create a welcoming and inviting space where customers can relax and enjoy their coffee.',
      ] },
      { type: 'image', src: 'assets/work/cozy-cup/13-brick-sign.webp' },
    ],
    credits: [{ role: 'Brand identity', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'cyclopean',
    name: 'Cyclopean',
    tagline: 'Relax. Unwind. Dine. — a sushi brand with a modern edge.',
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
    info: {
      Scope: 'Logo, logo animation, colour palette, typography, packaging, business cards, signage, social media',
      Role: 'Brand designer',
      Industry: 'Sushi restaurant',
      Year: '2024',
    },
    blocks: [
      { type: 'text', label: 'The brand', text: [
        'A complete visual identity for a sushi brand, blending authentic Japanese essence with a modern and appealing touch.',
        'The primary goal was to create a design that reflects quality and excellence while attracting a wide audience of sushi lovers.',
      ] },
      { type: 'video', src: 'assets/work/cyclopean/02-logo-anim.mp4', poster: 'assets/work/cyclopean/02-logo-anim-poster.webp' },
      { type: 'text', label: 'Key elements', text: [
        'Logo: a sleek and elegant design that combines traditional sushi symbols with a contemporary aesthetic.',
        'Colour: a harmonious mix of red, black and wisp pink to convey sophistication and a classic feel. Typography: modern, readable fonts that enhance professionalism and clarity.',
      ] },
      { type: 'image', src: 'assets/work/cyclopean/03-check.webp' },
      { type: 'image', src: 'assets/work/cyclopean/04-containers.webp' },
      { type: 'image', src: 'assets/work/cyclopean/05-box.webp' },
      { type: 'image', src: 'assets/work/cyclopean/06-noodle-box.webp' },
      { type: 'image', src: 'assets/work/cyclopean/07-chopsticks.webp' },
      { type: 'image', src: 'assets/work/cyclopean/08-clear-box.webp' },
      { type: 'video', src: 'assets/work/cyclopean/09-strip.mp4', poster: 'assets/work/cyclopean/09-strip-poster.webp' },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#D0141E', name: 'Cyclopean red', pct: 40 },
        { hex: '#0D0D0D', name: 'Black', pct: 45 },
        { hex: '#F4D9D6', name: 'Wisp pink', pct: 15 },
      ] },
      { type: 'image', src: 'assets/work/cyclopean/10-apron.webp' },
      { type: 'image', src: 'assets/work/cyclopean/11-bag.webp' },
      { type: 'image', src: 'assets/work/cyclopean/12-sign.webp' },
      { type: 'image', src: 'assets/work/cyclopean/13-window.webp' },
      { type: 'text', label: 'The challenge', text: [
        'The main challenge was merging traditional cultural elements with a modern design approach that resonates with the target audience and delivers a unique visual experience.',
      ] },
      { type: 'image', src: 'assets/work/cyclopean/14-posters.webp' },
      { type: 'image', src: 'assets/work/cyclopean/15-cards.webp' },
      { type: 'image', src: 'assets/work/cyclopean/16-stationery.webp' },
      { type: 'text', label: 'Outcome', text: [
        'A cohesive and striking brand identity that balances simplicity and elegance, effectively communicating the brand’s message and making it stand out in a competitive market.',
      ] },
      { type: 'image', src: 'assets/work/cyclopean/17-sushi.webp' },
    ],
    credits: [{ role: 'Brand identity', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'eman-hijab',
    name: 'Eman Hijab',
    tagline: 'A confident modest-fashion brand built on expressive lettering.',
    category: 'Brand Identity',
    year: 2024,
    accent: '#26324a',
    cover: 'assets/work/eman-hijab.jpg',
    info: { Scope: 'Brand identity, logotype, campaign', Role: 'Brand designer', Industry: 'Modest fashion' },
    blocks: [
      { type: 'text', label: 'The story', text: ['A modest fashion brand that needed a bold, expressive identity rooted in its letterforms.'] },
    ],
  },
];

/* How many projects (from the top of the list) appear in "Selected work".
   Every project still appears in "All work". */
window.FEATURED = 4;
