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
    dark: '#221512',            // page background for this case study
    cover: 'assets/work/ghazl/11.webp',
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
      { type: 'quote', text: 'Built on a different kind of bond.' },
      { type: 'image', src: 'assets/work/ghazl/08.webp' },
      { type: 'image', src: 'assets/work/ghazl/09.webp' },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#221512', name: 'Espresso', pct: 40 },
        { hex: '#523429', name: 'Chocolate', pct: 25 },
        { hex: '#24362B', name: 'Forest', pct: 20 },
        { hex: '#C8AF8A', name: 'Sand', pct: 15 },
      ] },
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
    tagline: 'A calm, considered identity for a specialty coffee ritual.',
    category: 'Branding & Packaging',
    year: 2026,
    accent: '#2c3a2c',
    cover: 'assets/work/sakin.jpg',
    info: {
      Scope: 'Brand identity, bilingual logotype, packaging, art direction',
      Role: 'Brand designer',
      Industry: 'Specialty coffee',
      Year: '2026',
    },
    blocks: [
      { type: 'text', label: 'The story', text: [
        'SAKIN is a specialty coffee brand built around one idea: coffee as a pause in the day.',
        'The identity had to feel calm and grounded — never loud — and carry that feeling from the cup to the screen.',
      ] },
      { type: 'quote', text: 'Coffee as a deliberate pause — not another rush in the day.' },
      { type: 'text', label: 'The identity', text: [
        'An English wordmark paired with Arabic calligraphy creates a bilingual system that feels distinct while staying closely connected across every application.',
      ] },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#1f2a20', name: 'Forest', pct: 60 },
        { hex: '#efe6d4', name: 'Cream', pct: 25 },
        { hex: '#6b5640', name: 'Roast', pct: 10 },
        { hex: '#b49a63', name: 'Gold', pct: 5 },
      ] },
      { type: 'keywords', label: 'Brand personality', words: ['Calm', 'Grounded', 'Tactile', 'Warm', 'Considered'] },
      { type: 'text', label: 'Art direction', text: [
        'Quiet and tactile: dark, warm environments, controlled contrast, and close attention to material, form, and the coffee ritual.',
      ] },
      { type: 'text', label: 'Applications', text: [
        'The system comes to life across cups, takeaway bags, menus, social media and packaging.',
      ] },
    ],
    credits: [{ role: 'Brand identity, packaging, art direction', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'melh',
    name: 'Melh',
    tagline: 'Saudi flavours, wrapped in the patterns of home.',
    category: 'Restaurant Branding',
    year: 2025,
    accent: '#5c212b',
    paper: '#E6D6C8',           // light page background for this case study
    cover: 'assets/work/melh/takeaway-box.webp',
    info: {
      Scope: 'Bilingual logo, monogram, pattern system, packaging, menu, storefront, social media',
      Role: 'Brand designer',
      Industry: 'Restaurant — burgers & fast food',
      Location: 'Saudi Arabia',
    },
    blocks: [
      { type: 'video', src: 'assets/work/melh/logo-reveal.mp4', poster: 'assets/work/melh/logo-reveal-poster.webp' },
      { type: 'text', label: 'The brand', text: [
        'MELH (مِلح — “salt”) is a Saudi restaurant serving burgers and fast food with a local soul: Saudi flavours, served fast.',
        'The identity had to feel contemporary and easy to read on the street, while carrying the warmth of Saudi visual culture.',
      ] },
      { type: 'images', src: ['assets/work/melh/logo-dark.webp', 'assets/work/melh/logo-light.webp'] },
      { type: 'text', label: 'Identity', text: [
        'A flowing Arabic wordmark sits above a condensed Latin MELH, with the line “Saudi Flavors” underneath. Both scripts share the same weight and rhythm, so the logo reads as one mark in either language.',
        'A round م monogram works as a stamp on boxes, cups and stickers.',
      ] },
      { type: 'text', label: 'Patterns', text: [
        'Two pattern systems carry the brand: a bold geometric pattern inspired by Sadu weaving, and a lighter one built from palms and arched doorways drawn from traditional Saudi architecture.',
      ] },
      { type: 'images', src: ['assets/work/melh/pattern-sadu.webp', 'assets/work/melh/pattern-palm.webp'] },
      { type: 'image', src: 'assets/work/melh/storefront.webp' },
      { type: 'palette', label: 'Colour', colors: [
        { hex: '#5C212B', name: 'Salt red', pct: 55 },
        { hex: '#E6D6C8', name: 'Sand', pct: 35 },
        { hex: '#1C1A19', name: 'Charcoal', pct: 10 },
      ] },
      { type: 'image', src: 'assets/work/melh/bag-set.webp' },
      { type: 'image', src: 'assets/work/melh/table-burger.webp' },
      { type: 'images', src: ['assets/work/melh/burger-box.webp', 'assets/work/melh/fast-food.webp'] },
      { type: 'image', src: 'assets/work/melh/chair.webp' },
      { type: 'text', label: 'Applications', text: [
        'The system runs across takeaway boxes, bags, cups, wrapping paper, menus, the storefront, staff uniforms and social media — one recognisable world from the counter to the feed.',
      ] },
      { type: 'images', src: ['assets/work/melh/menu-flat.webp', 'assets/work/melh/menu-table.webp'] },
      { type: 'image', src: 'assets/work/melh/social.webp' },
      { type: 'image', src: 'assets/work/melh/staff-phone.webp' },
    ],
    credits: [{ role: 'Brand identity, packaging, art direction', name: 'Mohamed Zaky' }],
  },
  {
    slug: 'logofolio-26',
    name: 'Logofolio ’26',
    tagline: 'Twenty logotypes and marks, redesigned.',
    category: 'Logo Design',
    year: 2026,
    accent: '#2a2a28',
    cover: 'assets/work/logofolio.jpg',
    info: { Scope: 'Logotypes & marks', Role: 'Designer', Type: 'Personal project' },
    blocks: [
      { type: 'text', label: 'The story', text: ['Twenty logo redesigns of well-known Egyptian and Gulf brands, created during Logojulio.'] },
    ],
  },
  {
    slug: 'cozy-cup',
    name: 'Cozy Cup',
    tagline: 'A warm, playful identity for a neighbourhood coffee shop.',
    category: 'Brand Identity',
    year: 2024,
    accent: '#2e3a1c',
    cover: 'assets/work/cozy-cup.jpg',
    info: { Scope: 'Brand identity, campaign, social media', Role: 'Brand designer', Industry: 'Coffee shop' },
    blocks: [
      { type: 'text', label: 'The story', text: ['A coffee shop identity built to feel friendly, warm and instantly recognisable.'] },
    ],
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
