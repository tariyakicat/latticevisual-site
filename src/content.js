const services = [
  {
    name: "Brand Identity",
    description: "We design your logo, choose type and colours, and show how they work together on products, in print and online.",
    engagement: "One-off + Retainer",
  },
  {
    name: "Brand Direction",
    description: "We work with you to define who the brand is for, how to position it and which name and visual direction fit.",
    engagement: "Strategy project",
  },
  {
    name: "Packaging & Product Visuals",
    description: "From the label on a bottle to the first image in your online shop, we design how people encounter the product.",
    engagement: "One-off / New launch",
  },
  {
    name: "Campaign & Communication",
    description: "We take a campaign idea into ads, posters, social posts and retail displays, adapting it to each format.",
    engagement: "One-off / Monthly",
  },
];

const disciplines = ["All", "Brand Identity", "Brand Direction", "Packaging & Product", "Digital Product", "Campaign Design"];
const sectors = ["All", "Beauty", "Food & Drink", "Lifestyle", "Interiors", "Retail", "Wellness"];

const projects = [
  {
    slug: "yoso",
    title: "YŌSO 養素",
    discipline: "Packaging & Product",
    sector: "Beauty",
    year: "2024",
    client: "YŌSO Skincare",
    ratio: "wide",
    visual: "art-yoso",
    coverImage: "/images/yoso/07-packaging-set.webp",
    intro:
      "Brand identity and packaging for a modern Chinese botanical skincare brand built around quiet ritual, precise formulation and a restrained product system.",
    quote: "Precision and patience became the central tension of the identity.",
  },
  {
    slug: "folk-solstice",
    title: "FOLK × SOLSTICE",
    discipline: "Packaging & Product",
    sector: "Food & Drink",
    year: "2025",
    client: "FOLK",
    ratio: "wide",
    visual: "art-folk-solstice",
    coverImage: "/images/folk-solstice/C4-life-kv.webp",
    intro:
      "A complete launch visual suite for a limited-edition botanical sparkling water collection, spanning e-commerce, packaging, campaign and social assets.",
    quote: "Every image had a platform, a crop and a job to do.",
  },
  {
    slug: "fern-coal",
    title: "Fern & Coal",
    discipline: "Packaging & Product",
    sector: "Lifestyle",
    year: "2025",
    client: "Fern & Coal",
    ratio: "wide",
    visual: "art-fern-coal",
    coverImage: "/images/fern-coal/C4_key_visual_dark_garden.webp",
    intro:
      "Packaging, product and launch visuals for an East London candle brand built around dark luxury, botanical materiality and controlled flame.",
    quote: "Every image should feel like the moment just before you light it.",
  },
  {
    slug: "lattice-beads",
    title: "Lattice Beads",
    discipline: "Digital Product",
    additionalDisciplines: ["Brand Identity"],
    sector: "Lifestyle",
    year: "2026",
    client: "Lattice Beads",
    ratio: "wide",
    coverImage: "/images/cover/lattice-beads.webp",
    intro: "Brand identity, mobile app design and App Store artwork for Lattice Beads. See how a fuse bead pattern travels from a phone to a connected light board.",
    quote: "One colour at a time.",
  },
  {
    slug: "atlan",
    title: "ATLAN",
    discipline: "Brand Identity",
    sector: "Interiors",
    year: "2024",
    client: "ATLAN",
    ratio: "wide",
    visual: "art-atlan",
    coverImage: "/images/atlan/11-lifestyle-studio.webp",
    intro:
      "Brand identity, product imagery and editorial photography for a Copenhagen lighting studio built around the geometry of light and absence.",
    quote: "The shade is a hypothesis. The shadow is the proof.",
  },
  {
    slug: "muru",
    title: "MURU",
    discipline: "Brand Identity",
    sector: "Lifestyle",
    year: "2024",
    client: "MURU",
    ratio: "wide",
    visual: "art-muru",
    coverImage: "/images/muru/15-brand-collection.webp",
    intro:
      "Brand identity, product imagery and editorial photography for a Helsinki ceramics studio built around tactility, surface and hand-thrown imperfection.",
    quote: "Objects made by hand accumulate the intention of the maker.",
  },
  {
    slug: "brume",
    title: "BRUME",
    discipline: "Brand Identity",
    sector: "Beauty",
    year: "2024",
    client: "BRUME",
    ratio: "wide",
    visual: "art-brume",
    coverImage: "/images/brume/11-lifestyle-fog.webp",
    intro:
      "Brand identity, packaging imagery and editorial photography for a Grasse perfume house built around scent, absence and controlled darkness.",
    quote: "The scent of the invisible.",
  },
  {
    slug: "morrow-coffee",
    title: "Morrow Coffee",
    discipline: "Brand Direction",
    sector: "Food & Drink",
    year: "2024",
    client: "Morrow Coffee",
    ratio: "tall",
    visual: "art-morrow",
    coverImage: "/images/morrow-coffee/C1_cafe_facade.webp",
    intro:
      "Brand direction for a specialty coffee launch, built around the Ring mark, restrained retail applications and a system ready to scale.",
    quote: "The ring is the mark of morning: cup rim, sun, and a complete thought.",
  },
  {
    slug: "aurelia-gifting",
    title: "Aurelia Gifting",
    discipline: "Packaging & Product",
    sector: "Lifestyle",
    year: "2026",
    client: "Aurelia",
    ratio: "standard",
    visual: "art-aurelia",
    coverImage: "/images/aurelia-gifting/cover.webp",
    intro:
      "Gift packaging visuals and product cards designed to make a small brand feel polished across web, print and unboxing.",
    quote: "Every touchpoint should feel like part of the same gesture.",
  },
  {
    slug: "kiko-home",
    title: "Kiko Home",
    discipline: "Campaign Design",
    sector: "Retail",
    year: "2025",
    client: "Kiko Home",
    ratio: "ultra",
    visual: "art-kiko",
    coverImage: "/images/kiko-home/F1_storefront_exterior.webp",
    intro:
      "A campaign and communication design system for a home goods retail launch, built around repeatable grid logic, restrained colour and the Slot Mark.",
    quote: "The challenge was not to add more decoration, but to make every repeated element work harder.",
  },
  {
    slug: "foundry-market",
    title: "Foundry Market",
    discipline: "Brand Direction",
    sector: "Retail",
    year: "2025",
    client: "Foundry Market",
    ratio: "standard",
    visual: "art-foundry",
    coverImage: "/images/foundry-market/A1_brand_world_hero.webp",
    intro:
      "Brand story, positioning and art direction for an independent retail concept built around curated everyday objects and material seriousness.",
    quote: "The right everyday object, treated with attention, becomes something more than it was.",
  },
];

const yosoCase = {
  slug: "yoso",
  title: "YŌSO 養素",
  tagline: "Brand identity and packaging for a modern Chinese botanical skincare brand.",
  services: ["Brand Identity", "Packaging & Product Visuals"],
  client: "YŌSO Skincare",
  sector: ["Consumer Brands", "Fashion & Beauty"],
  year: 2024,
  localVideo: "yoso-hero",
  heroVideo: "",
  heroImage: "/images/yoso/01-logo-dark.webp",
  coverImage: "/images/yoso/07-packaging-set.webp",
  coverVisual: "art-yoso",
  pullQuotes: [
    {
      id: 1,
      insertAfterGroup: 0,
      text:
        "Lattice Visual built YŌSO's identity around a single tension: the precision of modern formulation and the patience of traditional botanical knowledge.",
    },
    {
      id: 2,
      insertAfterGroup: 3,
      text:
        "The mark's inner drop holds its weight at 12mm on a jar label and at 3 metres on a retail banner — without becoming either timid or loud.",
    },
    {
      id: 3,
      insertAfterGroup: 6,
      text:
        "Deep ink, parchment, pale celery, and warm copper — chosen not as a palette but as four precise emotional coordinates for a brand that refuses to rush.",
    },
  ],
  imageGroups: [
    {
      id: 1,
      layout: "full",
      images: [{ src: "/images/yoso/01-logo-dark.webp", alt: "YŌSO mark on deep ink background", aspectRatio: "16/9" }],
    },
    {
      id: 2,
      layout: "2col",
      images: [
        { src: "/images/yoso/02-logo-white.webp", alt: "YŌSO mark on cream paper card", aspectRatio: "4/3" },
        { src: "/images/yoso/03-mark-detail.webp", alt: "YŌSO mark — macro detail on uncoated paper", aspectRatio: "4/3" },
      ],
    },
    {
      id: 3,
      layout: "full",
      images: [{ src: "/images/yoso/04-color-type.webp", alt: "YŌSO color palette and typeface specimen", aspectRatio: "16/9" }],
    },
    {
      id: 4,
      layout: "2col",
      images: [
        { src: "/images/yoso/05-packaging-serum.webp", alt: "YŌSO Botanical Serum, pale grey stone", aspectRatio: "3/4" },
        { src: "/images/yoso/06-packaging-cream.webp", alt: "YŌSO Deep Moisture Cream, travertine", aspectRatio: "3/4" },
      ],
    },
    {
      id: 5,
      layout: "full",
      images: [{ src: "/images/yoso/07-packaging-set.webp", alt: "YŌSO full product line — morning light on limestone", aspectRatio: "16/9" }],
    },
    {
      id: 6,
      layout: "3col",
      images: [
        { src: "/images/yoso/08-render-01.webp", alt: "CGI render — Botanical Serum dropper", aspectRatio: "1/1" },
        { src: "/images/yoso/09-render-02.webp", alt: "CGI render — Deep Moisture Cream lid emboss", aspectRatio: "1/1" },
        { src: "/images/yoso/10-render-03.webp", alt: "CGI render — Botanical Mask tube", aspectRatio: "1/1" },
      ],
    },
    {
      id: 7,
      layout: "full",
      images: [{ src: "/images/yoso/11-lifestyle-01.webp", alt: "YŌSO products on travertine, strong morning directional light", aspectRatio: "21/9" }],
    },
    {
      id: 8,
      layout: "2col",
      images: [
        { src: "/images/yoso/12-label-detail.webp", alt: "YŌSO cream jar — embossed mark in raking light", aspectRatio: "1/1" },
        { src: "/images/yoso/13-card.webp", alt: "YŌSO brand card on white tissue", aspectRatio: "1/1" },
      ],
    },
    {
      id: 9,
      layout: "full",
      images: [{ src: "/images/yoso/14-giftbox.webp", alt: "YŌSO gift packaging, sage green box, copper foil mark", aspectRatio: "16/9" }],
    },
    {
      id: 10,
      layout: "2col",
      images: [
        { src: "/images/yoso/15-ecom-01.webp", alt: "YŌSO Botanical Serum — e-commerce main image", aspectRatio: "1/1" },
        { src: "/images/yoso/16-ecom-02.webp", alt: "YŌSO serum texture — amber drop mid-fall", aspectRatio: "1/1" },
      ],
    },
    {
      id: 11,
      layout: "full",
      images: [{ src: "/images/yoso/17-brand-scale.webp", alt: "YŌSO brand system — all touchpoints overhead flat-lay", aspectRatio: "16/9" }],
    },
  ],
  bodyText: [
    "YŌSO (養素) is a Chinese skincare brand founded on a single premise: that botanical patience and clinical precision are not opposites. Launched in 2024 with four core products — a botanical serum, a deep-moisture cream, a botanical mask, and a cleansing oil — each formula centres on a single hero ingredient, rigorously dosed and sourced from a specific growing region.",
    "Lattice Visual was engaged to build the brand from the ground up: identity, packaging design, and a complete suite of product visualisation assets for the digital launch. The brief was to carve out a distinct position in a skincare market crowded with either clinical-white minimalism or ornate heritage aesthetics. The challenge was to find a third register — quieter, more considered, and without precedent.",
    "The identity is anchored by a single mark: a thin circle enclosing a teardrop in outline form. It references the dropper — the precise instrument of botanical dosing — and the drop itself: the concentrated result of patient extraction. The mark scales without compromise from a 10mm jar emboss to a three-metre retail banner, and inverts cleanly between dark and light surfaces.",
    "Colour was developed from the raw materials of Chinese herbalism rather than from the skincare category itself. The primary palette — deep ink (深墨), parchment (宣), and pale celery (嫩) — draws from ink stone, mulberry paper, and fresh-cut fennel. A single warm copper appears only as embossed and foil-stamped finishes, used as punctuation rather than decoration, marking the handful of moments that earn emphasis.",
    "Packaging was designed to inhabit the territory between pharmacy restraint and luxury excess. The glass bottle and jar forms are round-shouldered and weighted at the base — stable, generous, unhurried. Labels are single-colour offset-printed on uncoated stock; the brand mark is blind-embossed on each lid. The shipper box, in natural kraft with an ink-stamped mark, extends the same sensibility to the unboxing moment without theatrical excess.",
    "For the digital launch on YŌSO's flagship and owned social channels, Lattice Visual produced a complete visual toolkit before any location photography was scheduled: white-background e-commerce renders for all four SKUs, atmospheric lifestyle renders on stone and linen surfaces, close-up formula texture shots, and a fifteen-second looping product animation. The resulting asset library gave the brand a consistent, high-quality visual presence from day one.",
  ],
  collaborators: [],
  nextProject: {
    title: "FOLK × SOLSTICE",
    slug: "folk-solstice",
    thumbnail: "/images/folk-solstice/C4-life-kv.webp",
    visual: "art-folk-solstice",
    tagline: "Botanically brewed. Seasonally limited.",
  },
};

const folkSolsticeCase = {
  slug: "folk-solstice",
  title: "FOLK × SOLSTICE",
  tagline: "Botanically brewed. Seasonally limited.",
  serviceType: "packaging",
  services: ["Packaging & Product Visuals", "E-commerce Assets", "Launch Visuals"],
  client: "FOLK",
  sector: ["Food & Drink", "Premium Beverage", "Brooklyn"],
  year: 2025,
  heroImage: "/images/folk-solstice/C4-life-kv.webp",
  coverImage: "/images/folk-solstice/C4-life-kv.webp",
  coverVisual: "art-folk-solstice",
  subheadline:
    "Complete launch visual suite for FOLK's summer 2025 limited edition — 15 assets across e-commerce, packaging, lifestyle, social, and gifting.",
  launchCopy: {
    hero: "SOLSTICE. Botanically brewed. 12 weeks only.",
    listing: "FOLK SOLSTICE 02 — White Peach & Ginger Sparkling Water · 330ml",
    gift: "The SOLSTICE gift set. All four summer botanicals. A twelve-week season in a box.",
  },
  deliverables: [
    {
      category: "E-commerce",
      description: "Amazon-compliant white-background shots for listings and product pages.",
      count: 4,
      images: [
        { src: "/images/folk-solstice/A1-ec-hero-02.webp", alt: "SOLSTICE 02 Amazon main image", aspect: "square", platform: "Amazon main image" },
        { src: "/images/folk-solstice/A2-ec-lineup.webp", alt: "All four SOLSTICE flavors lineup", aspect: "wide", platform: "Amazon / Shopify" },
        { src: "/images/folk-solstice/A3-ec-pour-white.webp", alt: "SOLSTICE 02 poured over ice on white", aspect: "square", platform: "Shopify secondary" },
        { src: "/images/folk-solstice/A4-ec-label-detail.webp", alt: "SOLSTICE 02 label botanical illustration detail", aspect: "square", platform: "Amazon alt image" },
      ],
    },
    {
      category: "Packaging renders",
      description: "Dark studio and editorial renders for press decks, wholesale, and DTC packaging pages.",
      count: 4,
      images: [
        { src: "/images/folk-solstice/B1-pkg-hero-dark.webp", alt: "SOLSTICE 02 dark studio hero", aspect: "portrait", platform: "PR kit / brand deck" },
        { src: "/images/folk-solstice/B2-pkg-collection.webp", alt: "Full SOLSTICE collection on slate", aspect: "wide", platform: "Wholesale catalog" },
        { src: "/images/folk-solstice/B3-pkg-giftbox.webp", alt: "SOLSTICE gift set box interior", aspect: "square", platform: "DTC gift page" },
        { src: "/images/folk-solstice/B4-pkg-label-art.webp", alt: "All four label artworks as flat prints", aspect: "wide", platform: "Brand deck" },
      ],
    },
    {
      category: "Lifestyle & campaign",
      description: "Natural seasonal images for the homepage, PR story, ingredient narrative, and key visual.",
      count: 4,
      images: [
        { src: "/images/folk-solstice/C1-life-table.webp", alt: "Summer table with FOLK SOLSTICE ice bucket", aspect: "wide", platform: "Website hero" },
        { src: "/images/folk-solstice/C2-life-pour.webp", alt: "SOLSTICE 02 pour action in backlight", aspect: "square", platform: "Editorial / PR" },
        { src: "/images/folk-solstice/C3-life-ingredients.webp", alt: "SOLSTICE bottles with botanical ingredients", aspect: "wide", platform: "Ingredient story" },
        { src: "/images/folk-solstice/C4-life-kv.webp", alt: "Campaign key visual with four bottles in summer garden", aspect: "portrait", platform: "Campaign hub / OOH" },
      ],
    },
    {
      category: "Social & launch",
      description: "Pre-cropped launch assets for Instagram Story and Feed placements.",
      count: 2,
      images: [
        { src: "/images/folk-solstice/D1-social-story.webp", alt: "SOLSTICE 02 Instagram Story format", aspect: "portrait", platform: "Instagram Story" },
        { src: "/images/folk-solstice/D2-social-feed.webp", alt: "SOLSTICE launch Instagram feed post", aspect: "square", platform: "Instagram Feed" },
      ],
    },
    {
      category: "Retail & gift",
      description: "Gift set reveal for the direct-to-consumer gifting program.",
      count: 1,
      images: [
        { src: "/images/folk-solstice/E1-gift-unbox.webp", alt: "SOLSTICE gift set overhead reveal", aspect: "square", platform: "DTC gift page" },
      ],
    },
  ],
  stats: {
    totalAssets: 15,
    sku: 4,
    formats: ["1:1", "16:9", "9:16", "4:5"],
    platforms: ["Amazon", "Shopify", "Instagram", "PR"],
  },
  nextProject: {
    title: "Fern & Coal",
    slug: "fern-coal",
    thumbnail: "/images/fern-coal/C4_key_visual_dark_garden.webp",
    visual: "art-fern-coal",
    tagline: "Slow burn.",
  },
};

const fernCoalCase = {
  slug: "fern-coal",
  title: "Fern & Coal",
  tagline: "Slow burn.",
  serviceType: "packaging",
  services: ["Packaging & Product Visuals", "Launch Visuals", "Retail Display"],
  client: "Fern & Coal",
  sector: ["Luxury Scented Candles", "Home Fragrance", "East London"],
  year: 2025,
  heroImage: "/images/fern-coal/C4_key_visual_dark_garden.webp",
  coverImage: "/images/fern-coal/C4_key_visual_dark_garden.webp",
  coverVisual: "art-fern-coal",
  subheadline: "Core collection launch for a three-vessel candle range, spanning DTC product imagery, dark studio packaging renders, campaign assets, retail displays, and exhibition mockups.",
  launchCopy: {
    hero: "Dark luxury, hand-poured.",
    listing: "Three vessels. Three materials. One slow burn.",
    gift: "Core collection gift set — matte black, concrete, ribbed glass.",
  },
  deliverables: [
    {
      category: "E-commerce",
      description: "White and near-white product images for Shopify, Google Shopping, and DTC product galleries.",
      count: 4,
      images: [
        { src: "/images/fern-coal/A1_hero_smoke_cedar_white.webp", alt: "No. 01 SMOKE & CEDAR hero on pure white", aspect: "square", platform: "Shopify hero / Google Shopping" },
        { src: "/images/fern-coal/A2_three_vessel_lineup_white.webp", alt: "All three Fern & Coal vessels lined up on white", aspect: "wide", platform: "Shopify collection / Press kit" },
        { src: "/images/fern-coal/A3_lit_candle_white_bg.webp", alt: "No. 03 ASH & BLOOM lit on white background", aspect: "square", platform: "Product detail / DTC email" },
        { src: "/images/fern-coal/A4_label_detail_closeup.webp", alt: "No. 03 ribbed glass and label close-up", aspect: "square", platform: "Product detail gallery" },
      ],
    },
    {
      category: "Packaging renders",
      description: "Dark studio images for gifting, press, material detail, and product-story pages.",
      count: 4,
      images: [
        { src: "/images/fern-coal/B1_gift_box_dark_studio.webp", alt: "No. 01 candle in matte black gift box", aspect: "portrait", platform: "DTC gift page / Press kit" },
        { src: "/images/fern-coal/B2_three_vessels_concrete_moody.webp", alt: "Three vessels on raw concrete in dark studio light", aspect: "wide", platform: "Brand story / Press kit" },
        { src: "/images/fern-coal/B3_exploded_gift_flatlay.webp", alt: "Exploded gift set flatlay with vessel, box, tissue, ribbon, and matchbook", aspect: "wide", platform: "DTC gift page / PR editorial" },
        { src: "/images/fern-coal/B4_box_deboss_closeup.webp", alt: "Black-on-black debossed Fern & Coal gift box lid", aspect: "square", platform: "Product detail / Press kit" },
      ],
    },
    {
      category: "Lifestyle / Campaign",
      description: "Environmental candlelight images for homepage, email, editorial, and campaign hero usage.",
      count: 4,
      images: [
        { src: "/images/fern-coal/C1_evening_interior_amber.webp", alt: "Two Fern & Coal candles lit on a dark wooden sideboard", aspect: "wide", platform: "Homepage hero / Editorial" },
        { src: "/images/fern-coal/C2_bathroom_shelf_morning.webp", alt: "No. 02 concrete vessel on bathroom tile shelf with fern", aspect: "portrait", platform: "Instagram feed / Editorial" },
        { src: "/images/fern-coal/C3_winter_table_setting.webp", alt: "No. 03 ribbed glass candle lit on winter table with tea", aspect: "wide", platform: "Email campaign / DTC homepage" },
        { src: "/images/fern-coal/C4_key_visual_dark_garden.webp", alt: "Campaign key visual with three lit candles in a dark garden", aspect: "wide", platform: "Campaign hero / Advertising" },
      ],
    },
    {
      category: "Social / Launch",
      description: "Pre-cropped social placements with safe zones for story UI and overlay text.",
      count: 2,
      images: [
        { src: "/images/fern-coal/D1_story_9x16_smoke_cedar.webp", alt: "Instagram Story asset with No. 01 lit in darkness", aspect: "portrait", platform: "Instagram Story / Reel / TikTok" },
        { src: "/images/fern-coal/D2_feed_1x1_forest_floor.webp", alt: "Overhead forest floor flatlay with No. 02 and ferns", aspect: "square", platform: "Instagram Feed / Pinterest" },
      ],
    },
    {
      category: "Press / Editorial",
      description: "Lookbook-style flatlay for gift guides, press kits, and seasonal editorial placements.",
      count: 1,
      images: [
        { src: "/images/fern-coal/E1_press_flatlay_linen.webp", alt: "All three Fern & Coal vessels and gift components on ivory linen", aspect: "wide", platform: "Press kit / Gift guide" },
      ],
    },
    {
      category: "Social Mockups",
      description: "Deployment mockups for pitch decks, PR reporting, and social content planning.",
      count: 3,
      images: [
        { src: "/images/fern-coal/F1_instagram_grid_mockup.webp", alt: "Nine-post Fern & Coal Instagram grid mockup", aspect: "square", platform: "Content planning / Pitch deck" },
        { src: "/images/fern-coal/F2_iphone_feed_mockup.webp", alt: "iPhone showing Fern & Coal Instagram feed post", aspect: "portrait", platform: "Social media report" },
        { src: "/images/fern-coal/F3_iphone_story_in_hand.webp", alt: "Hand holding iPhone with Fern & Coal Story active", aspect: "portrait", platform: "PR kit / Social report" },
      ],
    },
    {
      category: "Retail Display",
      description: "Retail shelf and point-of-sale visuals for wholesale presentations and stockist kits.",
      count: 2,
      images: [
        { src: "/images/fern-coal/G1_retail_shelf_display.webp", alt: "Three Fern & Coal vessels on dark oak retail shelf", aspect: "wide", platform: "Retail pitch / Wholesale" },
        { src: "/images/fern-coal/G2_pos_tabletop_display.webp", alt: "Tabletop POS setup with No. 01 candle and display card", aspect: "portrait", platform: "Stockist kit / Retail pitch" },
      ],
    },
    {
      category: "Exhibition / Display Boards",
      description: "Large-format campaign boards and in-situ display mockups for pop-up retail and launch events.",
      count: 3,
      images: [
        { src: "/images/fern-coal/H1_pullup_banner_artwork.webp", alt: "Pull-up banner artwork with dark garden candle visual", aspect: "portrait", platform: "Pop-up / Trade events" },
        { src: "/images/fern-coal/H2_banner_in_situ.webp", alt: "Pull-up banner in minimal pop-up space with product plinth", aspect: "portrait", platform: "Event documentation" },
        { src: "/images/fern-coal/H3_exhibition_wall_panel.webp", alt: "Exhibition wall panel with Fern & Coal product plinths", aspect: "wide", platform: "Gallery launch / Press coverage" },
      ],
    },
  ],
  stats: {
    totalAssets: 23,
    sku: 3,
    formats: ["1:1", "2:3", "3:2", "9:16", "Print"],
    platforms: ["Shopify DTC", "Instagram", "Press", "Gift retail", "Pop-up"],
  },
  pullQuotes: [
    "The brief was singular: every image should feel like the moment just before you light it.",
    "Three vessels, three materials. The job is to let each surface speak for itself — the photography just gets out of the way.",
  ],
  bodyText: [
    "Fern & Coal came to us with three vessels and one sentence: slow burn. A matte black ceramic, a raw concrete cylinder, a ribbed clear glass. Same form, radically different materials. The challenge was never the individual SKU — it was making the three read as a coherent collection while keeping each material visually distinct.",
    "We built the visual system around material honesty. No artificial warmth layered in. The concrete photographs like concrete — fine-grain, grey, slightly cold. The ceramic absorbs light rather than returning it. The ribbed glass refracts the flame from within when lit. Each vessel behaves differently under the same light, and that difference is the whole story.",
    "The gift packaging presented a specific technical problem: a black-on-black debossed wordmark. The only way to read it is under a raking light. B4 is entirely that — one strip light at fifteen degrees, the letterforms catching just enough shadow to be legible. It is the most deliberately understated product shot in the set, and probably the most important for communicating the brand's positioning.",
    "For the campaign key visual, we moved entirely outdoors — three lit vessels on dark slate stepping stones in a garden at dusk. No artificial light introduced. The flames are the only illumination, and they barely reach the surrounding ferns. It is a difficult shot to control technically, but it is the one that communicates what the brand actually is: dark, botanical, unhurried.",
  ],
  nextProject: {
    title: "FOLK × SOLSTICE",
    slug: "folk-solstice",
    thumbnail: "/images/folk-solstice/C4-life-kv.webp",
    visual: "art-folk-solstice",
    tagline: "Botanically brewed. Seasonally limited.",
  },
};

const atlanCase = {
  slug: "atlan",
  title: "ATLAN",
  tagline: "Craft the shadow.",
  services: ["Brand Identity", "Editorial Photography", "Product Visualization"],
  client: "ATLAN",
  sector: ["Architectural Lighting", "Home & Interiors", "Copenhagen"],
  year: 2024,
  heroImage: "/images/atlan/04-product-01-washi.webp",
  coverImage: "/images/atlan/04-product-01-washi.webp",
  coverVisual: "art-atlan",
  pullQuotes: [
    {
      id: 1,
      insertAfterGroup: 0,
      text: "The shade is a hypothesis. The shadow is the proof.",
      attribution: "Studio brief, ATLAN 07 CAST",
    },
    {
      id: 2,
      insertAfterGroup: 5,
      text:
        "The Plumb Mark takes two seconds to understand and a lifetime to forget. A line and a circle: the cord, the globe.",
      attribution: "Lattice Visual, brand identity rationale",
    },
  ],
  imageGroups: [
    {
      id: 1,
      layout: "2col",
      images: [
        { src: "/images/atlan/01-logo-dark.webp", alt: "ATLAN Plumb Mark on charcoal", aspectRatio: "1/1" },
        { src: "/images/atlan/02-logo-light.webp", alt: "ATLAN Plumb Mark on bone", aspectRatio: "1/1" },
      ],
    },
    {
      id: 2,
      layout: "full",
      images: [{ src: "/images/atlan/03-palette.webp", alt: "ATLAN colour palette", aspectRatio: "16/9" }],
    },
    {
      id: 3,
      layout: "2col",
      images: [
        { src: "/images/atlan/04-product-01-washi.webp", alt: "ATLAN 01 WASHI pendant", aspectRatio: "3/4" },
        { src: "/images/atlan/05-product-07-cast.webp", alt: "ATLAN 07 CAST pendant", aspectRatio: "3/4" },
      ],
    },
    {
      id: 4,
      layout: "3col",
      images: [
        { src: "/images/atlan/06-detail-washi-light.webp", alt: "Washi paper translucency detail", aspectRatio: "1/1" },
        { src: "/images/atlan/07-detail-brass-hardware.webp", alt: "Aged brass fixture ring detail", aspectRatio: "1/1" },
        { src: "/images/atlan/08-detail-shadow-geometry.webp", alt: "Shadow geometry on plaster", aspectRatio: "1/1" },
      ],
    },
    {
      id: 5,
      layout: "2col",
      images: [
        { src: "/images/atlan/09-detail-oak-arm.webp", alt: "Oak arm joinery detail", aspectRatio: "1/1" },
        { src: "/images/atlan/13-brand-box.webp", alt: "ATLAN packaging", aspectRatio: "1/1" },
      ],
    },
    {
      id: 6,
      layout: "full",
      images: [{ src: "/images/atlan/10-lifestyle-dining.webp", alt: "ATLAN 01 WASHI over dining table", aspectRatio: "16/9" }],
    },
    {
      id: 7,
      layout: "2col",
      images: [
        { src: "/images/atlan/11-lifestyle-studio.webp", alt: "ATLAN 07 CAST in an architect's studio", aspectRatio: "16/9" },
        { src: "/images/atlan/12-lifestyle-bedroom.webp", alt: "ATLAN 04 ARCH in bedroom", aspectRatio: "16/9" },
      ],
    },
    {
      id: 8,
      layout: "2col",
      images: [
        { src: "/images/atlan/14-brand-card.webp", alt: "ATLAN specification card", aspectRatio: "1/1" },
        { src: "/images/atlan/15-brand-collection.webp", alt: "ATLAN full collection", aspectRatio: "16/9" },
      ],
    },
  ],
  bodyText: [
    "ATLAN came to Lattice Visual with a problem familiar to design-led hardware brands: the product spoke fluently in person and fell completely silent on screen. Their studio, a converted warehouse in Copenhagen's Refshaleøen district, produced four pendant lights that interior architects had waited months to get hold of. The website showed grey squares.",
    "The first decision was about the logo. ATLAN had been operating with a wordmark — the brand name set in a geometric sans-serif — which read clearly enough on paper but gave no visual anchor when a product photograph needed to carry branding. We needed a mark small enough to engrave into a 28mm brass ring, reproducible enough to blind-deboss into matte cardstock, and distinctive enough to read at scale on a trade fair banner. The Plumb Mark emerged from a single sketch session: the pendant reduced to its two irreducible components.",
    "The line is the cord. The circle is the globe. Together they describe every pendant light that has ever existed — from a bare Edison bulb in a warehouse loft to an ATLAN 01 WASHI at the center of a Michelin-starred dining room. The mark holds that full range without explanation. It carries the weight of the whole catalog in two strokes.",
    "Photography presented an unusual brief: the subject of every image is not the fixture but the light it produces. We built all fifteen images around this premise. The macro studies show washi paper backlit to near-transparency, brass oxidization catching raking light, an oak joint that you want to touch through the screen. The product heroes place each fixture alone against deep charcoal and let the glow do the work. The lifestyle shots are almost entirely dark — the fixture and its shadow pool define the space.",
    "The shadow is in every image. This was deliberate. ATLAN's studio brief for the 07 CAST read: \"The shade is a hypothesis. The shadow is the proof.\" The circular pool of warm light that the 07 CAST projects onto any surface below it is the product's essential feature — not the aluminum dome, which you see in the shop, but the perfect geometry it produces at 11pm on a concrete floor.",
    "The brand system uses two colors, two typefaces, and one mark. This is not minimalism as aesthetic choice; it is minimalism as faith in the product. When the product is strong enough, the identity does not compete with it.",
  ],
  collaborators: [],
  nextProject: {
    title: "YŌSO 養素",
    slug: "yoso",
    thumbnail: "/images/yoso/07-packaging-set.webp",
    visual: "art-yoso",
    tagline: "Brand identity and packaging for a modern Chinese botanical skincare brand.",
  },
};

const muruCase = {
  slug: "muru",
  title: "MURU",
  tagline: "Made with intention.",
  services: ["Brand Identity", "Editorial Photography", "Product Identity"],
  client: "MURU",
  sector: ["Studio Ceramics", "Tableware", "Helsinki"],
  year: 2024,
  heroImage: "/images/muru/04-product-bowl-28.webp",
  coverImage: "/images/muru/04-product-bowl-28.webp",
  coverVisual: "art-muru",
  pullQuotes: [
    {
      id: 1,
      insertAfterGroup: 0,
      text:
        "The glaze breaks at the rim because it should. That is not an error. That is where the object tells you it was made.",
      attribution: "MURU studio notes, 2023",
    },
    {
      id: 2,
      insertAfterGroup: 5,
      text:
        "The Muru Mark is two circles in conversation. The overlap is not a problem to solve — it is the point.",
      attribution: "Lattice Visual, brand identity rationale",
    },
  ],
  imageGroups: [
    {
      id: 1,
      layout: "2col",
      images: [
        { src: "/images/muru/01-logo-dark.webp", alt: "MURU mark on iron dark background", aspectRatio: "1/1" },
        { src: "/images/muru/02-logo-light.webp", alt: "MURU mark on ash light background", aspectRatio: "1/1" },
      ],
    },
    {
      id: 2,
      layout: "full",
      images: [{ src: "/images/muru/03-palette.webp", alt: "MURU colour palette", aspectRatio: "16/9" }],
    },
    {
      id: 3,
      layout: "2col",
      images: [
        { src: "/images/muru/04-product-bowl-28.webp", alt: "MURU BOWL 28 in fog glaze", aspectRatio: "3/4" },
        { src: "/images/muru/05-product-cup-08.webp", alt: "MURU CUP 08 with morning steam", aspectRatio: "3/4" },
      ],
    },
    {
      id: 4,
      layout: "3col",
      images: [
        { src: "/images/muru/06-detail-glaze-break.webp", alt: "Glaze breaking at rim edge", aspectRatio: "1/1" },
        { src: "/images/muru/07-detail-throwing-rings.webp", alt: "Throwing rings on raw stoneware", aspectRatio: "1/1" },
        { src: "/images/muru/08-detail-clay-foot.webp", alt: "Unglazed foot ring with Muru Mark", aspectRatio: "1/1" },
      ],
    },
    {
      id: 5,
      layout: "2col",
      images: [
        { src: "/images/muru/09-detail-iron-speck.webp", alt: "Iron oxide speckling in glaze", aspectRatio: "1/1" },
        { src: "/images/muru/13-brand-wrap.webp", alt: "MURU kraft paper wrapping", aspectRatio: "1/1" },
      ],
    },
    {
      id: 6,
      layout: "full",
      images: [{ src: "/images/muru/10-lifestyle-morning.webp", alt: "MURU objects on morning table", aspectRatio: "16/9" }],
    },
    {
      id: 7,
      layout: "2col",
      images: [
        { src: "/images/muru/11-lifestyle-vessel.webp", alt: "MURU VESSEL 15 on winter windowsill", aspectRatio: "16/9" },
        { src: "/images/muru/12-lifestyle-shelf.webp", alt: "MURU objects on kitchen shelf", aspectRatio: "16/9" },
      ],
    },
    {
      id: 8,
      layout: "2col",
      images: [
        { src: "/images/muru/14-brand-tag.webp", alt: "MURU linen hang tag", aspectRatio: "1/1" },
        { src: "/images/muru/15-brand-collection.webp", alt: "MURU full collection on limestone", aspectRatio: "16/9" },
      ],
    },
  ],
  bodyText: [
    "MURU came to Lattice Visual with a brief that most product brands avoid stating plainly: their objects could not be understood from a photograph. The weight of a MURU BOWL 28 in both hands — the slight warmth retained from the dishwasher, the small irregularity in the rim where the clay compressed differently — none of this exists on a screen. The studio wanted us to try anyway.",
    "The logo brief was equally direct. MURU had no mark at all — only a wordmark set in a rounded sans-serif that read as pleasant and forgettable. They needed something that could be pressed into raw clay before a firing, stamped onto kraft paper with a rubber block, and embroidered onto a linen tag with a single needle pass. Three very different surfaces, one mark.",
    "The Muru Mark is two equal circles overlapping. The distance between their centers is exactly 65% of their shared diameter — enough overlap to create a clear lens-shaped intersection, not so much that either circle loses its independence. What happens in the intersection is nothing: the two outlines simply cross, and the inside of both circles remains empty. Two things touching without merging.",
    "Photography for MURU was built entirely around surface. The macro studies — glaze pooling at a rim, the throwing rings left by a finger, iron oxide specks fired into a glaze — are not supporting material. They are the primary argument for the brand. A customer who has seen the close-up of the fog glaze breaking at the bowl's rim has understood something about the object that a full product shot cannot convey. They have been shown the evidence of making.",
    "The lifestyle images follow the same logic: spare, close to the objects, organized around a single source of natural light. The morning table does not try to sell a lifestyle. It shows two MURU objects being used for what they are — a bowl holding food, a cup holding a hot drink — with the kind of stillness that comes from objects that are worth returning to each morning.",
    "The brand system uses five colors, all of them derived from the material: clay, ash, iron, fog, oxide. The typography is quiet enough to disappear. What remains is the mark — two circles in contact — and the objects themselves.",
  ],
  collaborators: [],
  nextProject: {
    title: "ATLAN",
    slug: "atlan",
    thumbnail: "/images/atlan/04-product-01-washi.webp",
    visual: "art-atlan",
    tagline: "Craft the shadow.",
  },
};

const brumeCase = {
  slug: "brume",
  title: "BRUME",
  tagline: "The scent of the invisible.",
  services: ["Brand Identity", "Editorial Photography", "Packaging Identity"],
  client: "BRUME",
  sector: ["Niche Perfumery", "Luxury Goods", "Grasse"],
  year: 2024,
  heroImage: "/images/brume/04-product-bottle-01.webp",
  coverImage: "/images/brume/04-product-bottle-01.webp",
  coverVisual: "art-brume",
  pullQuotes: [
    {
      id: 1,
      insertAfterGroup: 0,
      text:
        "We are not selling a smell. We are selling the specific way air felt in a specific place.",
      attribution: "BRUME founder brief, 2023",
    },
    {
      id: 2,
      insertAfterGroup: 5,
      text:
        "The Void Mark is a diamond with a hole through it. The hole is the point.",
      attribution: "Lattice Visual, brand identity rationale",
    },
  ],
  imageGroups: [
    {
      id: 1,
      layout: "2col",
      images: [
        { src: "/images/brume/01-logo-dark.webp", alt: "BRUME Void Mark on fumee dark background", aspectRatio: "1/1" },
        { src: "/images/brume/02-logo-light.webp", alt: "BRUME Void Mark on ivoire background", aspectRatio: "1/1" },
      ],
    },
    {
      id: 2,
      layout: "full",
      images: [{ src: "/images/brume/03-palette.webp", alt: "BRUME colour palette", aspectRatio: "16/9" }],
    },
    {
      id: 3,
      layout: "2col",
      images: [
        { src: "/images/brume/04-product-bottle-01.webp", alt: "BRUME 01 PLUIE bottle", aspectRatio: "3/4" },
        { src: "/images/brume/05-product-group.webp", alt: "All four BRUME fragrances", aspectRatio: "16/9" },
      ],
    },
    {
      id: 4,
      layout: "3col",
      images: [
        { src: "/images/brume/06-detail-bottle-glass.webp", alt: "Matte black glass refraction at corner", aspectRatio: "1/1" },
        { src: "/images/brume/07-detail-brass-cap.webp", alt: "Machined brass cap close-up", aspectRatio: "1/1" },
        { src: "/images/brume/08-detail-kraft-label.webp", alt: "Void Mark blind-debossed on kraft", aspectRatio: "1/1" },
      ],
    },
    {
      id: 5,
      layout: "2col",
      images: [
        { src: "/images/brume/09-detail-ingredient.webp", alt: "Vetiver roots and grey amber resin", aspectRatio: "1/1" },
        { src: "/images/brume/13-brand-box.webp", alt: "BRUME black rigid box interior", aspectRatio: "1/1" },
      ],
    },
    {
      id: 6,
      layout: "full",
      images: [{ src: "/images/brume/10-lifestyle-vanity.webp", alt: "BRUME bottle on marble shelf in morning light", aspectRatio: "16/9" }],
    },
    {
      id: 7,
      layout: "2col",
      images: [
        { src: "/images/brume/11-lifestyle-fog.webp", alt: "BRUME bottle on coastal rock in morning fog", aspectRatio: "16/9" },
        { src: "/images/brume/12-lifestyle-interior.webp", alt: "BRUME bottle by candlelight at a dark desk", aspectRatio: "16/9" },
      ],
    },
    {
      id: 8,
      layout: "2col",
      images: [
        { src: "/images/brume/14-brand-card.webp", alt: "BRUME formula card with Void Mark", aspectRatio: "1/1" },
        { src: "/images/brume/15-brand-collection.webp", alt: "All four BRUME bottles in perspective line", aspectRatio: "16/9" },
      ],
    },
  ],
  bodyText: [
    "BRUME came to Lattice Visual with a problem that is not a problem most brands would admit to having: the product is invisible. A perfume house cannot photograph what it sells. It can photograph the bottle, the box, the materials, the landscape where the raw ingredients grow — but the thing itself, the scent, exists only in air and in memory. The studio wanted their visual identity to acknowledge this directly, rather than perform the aspirational imagery the category usually demands.",
    "The Void Mark emerged from exactly this admission. The brief for the logo was one sentence: show the absence. The resulting mark is a solid diamond — bold, heavy, monumental — with a perfect circle removed from its center. The diamond is mass. The circle is nothing. Together they describe the brand's central fact: there is something here, and at the center of it there is something you cannot see.",
    "The mark breaks from every convention of the niche fragrance category, where logos are typically either calligraphic wordmarks or fine-line emblems suggesting old-world herbaria. The Void Mark is geometric, industrial in its precision, closer to a Bauhaus exercise than a fragrance bottle. This is deliberate. BRUME's fragrances are not romantic. They are precise atmospheric descriptions, numbered not named, formulated with the same discipline a chemist brings to a composition.",
    "Photography followed the same logic of controlled restraint. All fifteen images are single-source lit — a window, a candle, a controlled studio spot. No fill, no bounce, no softening. The shadows are part of the image, not accidents to be corrected. The bottle's matte black surface absorbs rather than reflects light, which means the image is largely composed of what the light misses — the dark mass of the object, and one or two surfaces where the source lands.",
    "The fog landscape image was the most contested in the review process. The studio's instinct was to avoid cliched product-in-nature photography. The argument for it: BRUME 01 PLUIE exists as an attempt to recreate the specific quality of air that precedes rain on coastal stone. A photograph of the bottle in actual coastal fog is not an advertisement — it is a proof of origin. The fog is the source material. The bottle contains a version of it.",
    "The brand system is two colors and one mark. No pattern. No secondary graphic language. No supporting illustration. The identity earns its confidence by what it removes — which is, in the end, the only logic available to a house that makes things you cannot see.",
  ],
  collaborators: [],
  nextProject: {
    title: "MURU",
    slug: "muru",
    thumbnail: "/images/muru/04-product-bowl-28.webp",
    visual: "art-muru",
    tagline: "Made with intention.",
  },
};

const morrowCoffeeCase = {
  slug: "morrow-coffee",
  title: "Morrow Coffee",
  tagline: "Good morning.",
  serviceType: "brand-direction",
  services: ["Brand Direction", "Visual Identity", "Retail Communication"],
  client: "Morrow Coffee",
  sector: ["Specialty Coffee", "Food & Drink", "East London"],
  year: 2024,
  heroImage: "/images/morrow-coffee/C1_cafe_facade.webp",
  coverImage: "/images/morrow-coffee/C1_cafe_facade.webp",
  coverVisual: "art-morrow",
  subheadline:
    "Brand direction for a specialty coffee launch, built around a restrained identity system that can carry product, campaign, retail, print, and social communication without feeling inflated.",
  launchHighlights: [
    {
      label: "Mark",
      value: "The Ring: a solid geometric washer that reads as cup rim, morning sun, and a quiet memory hook.",
    },
    {
      label: "System",
      value: "Roast, Milk, and a single Copper rule create a warm but disciplined identity for retail touchpoints.",
    },
    {
      label: "Rollout",
      value: "Cups, bags, menus, storefront, campaign posters, OOH, and social templates share one visual behaviour.",
    },
  ],
  deliverables: [
    {
      category: "Identity System",
      description: "Core documentation of the Ring mark, colour system, typography, and scale behaviour.",
      count: 3,
      images: [
        { src: "/images/morrow-coffee/A1_ring_mark_three_grounds.webp", alt: "Morrow Coffee Ring mark on Roast, Milk, and grey grounds", aspect: "square", platform: "Brand guidelines" },
        { src: "/images/morrow-coffee/A2_colour_type_specimen.webp", alt: "Morrow Coffee colour and typography specimen sheet", aspect: "square", platform: "Brand guidelines" },
        { src: "/images/morrow-coffee/A3_ring_mark_scale_study.webp", alt: "Morrow Coffee Ring mark scale study on Roast ground", aspect: "portrait", platform: "Identity documentation" },
      ],
    },
    {
      category: "Product Applications",
      description: "Everyday coffee touchpoints showing the identity on cups, bags, sleeves, and takeaway packaging.",
      count: 4,
      images: [
        { src: "/images/morrow-coffee/B1_takeaway_cup.webp", alt: "Morrow Coffee matte Roast takeaway cup with Milk Ring mark", aspect: "square", platform: "Cup application" },
        { src: "/images/morrow-coffee/B2_coffee_bag.webp", alt: "Morrow Coffee 250g retail coffee bag with Copper rule", aspect: "square", platform: "Retail coffee bag" },
        { src: "/images/morrow-coffee/B3_cup_sleeve.webp", alt: "Morrow Coffee kraft cup sleeve detail with Roast Ring mark", aspect: "square", platform: "Cup sleeve detail" },
        { src: "/images/morrow-coffee/B4_takeaway_bag.webp", alt: "Morrow Coffee branded takeaway paper bag", aspect: "square", platform: "Retail takeaway" },
      ],
    },
    {
      category: "Retail & Environmental",
      description: "Spatial applications proving the system can carry a café façade, counter environment, and uniform touchpoint.",
      count: 3,
      images: [
        { src: "/images/morrow-coffee/C1_cafe_facade.webp", alt: "Morrow Coffee matte Roast café façade with Milk Ring mark", aspect: "square", platform: "Café exterior" },
        { src: "/images/morrow-coffee/C2_interior_counter.webp", alt: "Morrow Coffee interior counter area with large wall Ring mark", aspect: "portrait", platform: "Retail interior" },
        { src: "/images/morrow-coffee/C3_barista_apron.webp", alt: "Morrow Coffee branded Roast barista apron", aspect: "square", platform: "Uniform / Staff" },
      ],
    },
    {
      category: "Print & Collateral",
      description: "Matte printed pieces for handoff, menu navigation, and loyalty mechanics.",
      count: 3,
      images: [
        { src: "/images/morrow-coffee/D1_business_cards.webp", alt: "Morrow Coffee business card set on Milk linen", aspect: "square", platform: "Business cards" },
        { src: "/images/morrow-coffee/D2_folded_menu.webp", alt: "Morrow Coffee A5 folded menu card with Roast cover and Milk interior", aspect: "square", platform: "Menu card" },
        { src: "/images/morrow-coffee/D3_loyalty_stamp_card.webp", alt: "Morrow Coffee loyalty stamp cards with circular stamp system", aspect: "square", platform: "Loyalty card" },
      ],
    },
    {
      category: "Campaign Readiness",
      description: "Launch campaign formats showing the Ring and Good Morning line across dark, light, and outdoor contexts.",
      count: 3,
      images: [
        { src: "/images/morrow-coffee/E1_campaign_poster_dark.webp", alt: "Morrow Coffee Good Morning launch poster on Roast ground", aspect: "portrait", platform: "Launch poster" },
        { src: "/images/morrow-coffee/E2_ooh_outdoor.webp", alt: "Morrow Coffee outdoor advertising panel in urban context", aspect: "square", platform: "OOH / Outdoor" },
        { src: "/images/morrow-coffee/E3_campaign_keyvisual_light.webp", alt: "Morrow Coffee campaign key visual on Milk ground mounted on Roast wall", aspect: "portrait", platform: "Campaign key visual" },
      ],
    },
    {
      category: "Digital & Social",
      description: "Illustrative social templates using the same Roast/Milk rhythm and centred Ring logic.",
      count: 2,
      images: [
        { src: "/images/morrow-coffee/F1_instagram_feed.webp", alt: "Morrow Coffee Instagram Feed Now Open template", aspect: "square", platform: "Instagram Feed" },
        { src: "/images/morrow-coffee/F2_instagram_grid.webp", alt: "Morrow Coffee six-post Instagram grid preview", aspect: "square", platform: "Instagram Grid" },
      ],
    },
  ],
  stats: {
    totalAssets: 18,
    categories: 6,
    formats: ["1:1", "2:3"],
    platforms: ["Retail", "Product", "Print", "OOH", "Instagram"],
  },
  pullQuotes: [
    "The Ring is the mark of morning: the rim of a cup, the sun before it clears the horizon, a complete thought.",
    "The identity needed to feel confident at launch and restrained enough to scale.",
  ],
  bodyText: [
    "Morrow Coffee entered a specialty coffee market where visual memory builds fast and fades faster. The brand needed an identity that could carry product, campaign, and retail communication without feeling inflated. The direction had to be confident enough for launch, but restrained enough to grow beyond the first wave of touchpoints.",
    "The system is anchored by the Ring: two concentric circles forming a solid mark with an intentional void at its centre. It reads as the rim of a cup, the morning sun, and a complete thought. More importantly, it holds its form at every scale, from a cup sleeve to a café façade.",
    "Colour does most of the atmospheric work. Roast gives the system weight without becoming cold. Milk keeps the brand warm, tactile, and approachable. Copper appears only as a line or small accent, a controlled moment of warmth rather than a palette takeover.",
    "The rollout was designed as a working brand direction kit: cups, retail coffee bags, takeaway bags, menus, loyalty cards, campaign posters, OOH, and social templates. Each asset is different in use, but each returns to the same behaviour: centred geometry, generous spacing, matte materials, and quiet confidence.",
  ],
  nextProject: {
    title: "Aurelia Gifting",
    slug: "aurelia-gifting",
    thumbnail: "/images/aurelia-gifting/cover.webp",
    visual: "art-aurelia",
    tagline: "Gift packaging visuals and product cards for a polished small-brand launch.",
  },
};

const kikoHomeCase = {
  slug: "kiko-home",
  title: "Kiko Home",
  tagline: "Made for the home you're building.",
  serviceType: "campaign",
  services: ["Campaign & Communication Design", "Retail Communication", "Social Templates"],
  client: "Kiko Home",
  sector: ["Home Goods Retail", "Communication Design", "Retail"],
  year: 2025,
  heroImage: "/images/kiko-home/F1_storefront_exterior.webp",
  coverImage: "/images/kiko-home/F1_storefront_exterior.webp",
  coverVisual: "art-kiko",
  subheadline: "Campaign and communication design system for launch, spanning visual direction, retail touchpoints, product communication, social templates, and environmental applications.",
  launchHighlights: [
    {
      label: "System",
      value: "The Slot Mark, geometric type, and a three-colour palette built for repetition without noise.",
    },
    {
      label: "Launch",
      value: "A complete family of campaign posters, digital key visuals, store vinyl, and outdoor placements.",
    },
    {
      label: "Rollout",
      value: "Retail, e-commerce, Instagram, OOH, and print formats sharing the same margin and zone logic.",
    },
  ],
  deliverables: [
    {
      category: "Visual System Display",
      description: "Guideline-style assets documenting the Slot Mark, colour system, typography, and layout anatomy.",
      count: 3,
      images: [
        { src: "/images/kiko-home/A1_slot_mark_three_grounds.webp", alt: "Kiko Home Slot Mark on Ink, Paper, and Clay grounds", aspect: "square", platform: "Brand guidelines" },
        { src: "/images/kiko-home/A2_colour_type_specimen.webp", alt: "Kiko Home colour and type specimen sheet", aspect: "wide", platform: "Case study documentation" },
        { src: "/images/kiko-home/A3_grid_anatomy_diagram.webp", alt: "Kiko Home layout grid anatomy diagrams", aspect: "wide", platform: "Brand guidelines" },
      ],
    },
    {
      category: "Campaign & Launch Formats",
      description: "Launch-facing formats for retail interiors, storefront activation, digital key visuals, and outdoor media.",
      count: 4,
      images: [
        { src: "/images/kiko-home/B1_campaign_launch_poster.webp", alt: "Kiko Home campaign launch poster on Ink ground", aspect: "portrait", platform: "Retail / Print advertising" },
        { src: "/images/kiko-home/B2_store_window_vinyl.webp", alt: "Kiko Home store window vinyl graphic", aspect: "portrait", platform: "Retail exterior" },
        { src: "/images/kiko-home/B3_horizontal_key_visual.webp", alt: "Kiko Home horizontal digital key visual", aspect: "wide", platform: "Website / Email / Social ad" },
        { src: "/images/kiko-home/B4_ooh_transit_format.webp", alt: "Kiko Home transit shelter advertising panel", aspect: "wide", platform: "OOH / Outdoor" },
      ],
    },
    {
      category: "Retail Communication",
      description: "In-store physical communication pieces designed to carry the same mark, type, and colour behaviour at different scales.",
      count: 3,
      images: [
        { src: "/images/kiko-home/C1_shopping_bag.webp", alt: "Kiko Home branded Ink paper shopping bag", aspect: "portrait", platform: "Retail in-store" },
        { src: "/images/kiko-home/C2_hang_tag_family.webp", alt: "Kiko Home hang tag and price tag family", aspect: "square", platform: "Product tags" },
        { src: "/images/kiko-home/C3_aframe_pos_signage.webp", alt: "Kiko Home A-frame POS signage in retail interior", aspect: "portrait", platform: "Point of sale" },
      ],
    },
    {
      category: "Product Communication",
      description: "Reusable communication frames for product pages, folded insert cards, and lookbook spreads.",
      count: 3,
      images: [
        { src: "/images/kiko-home/D1_ecommerce_composition_template.webp", alt: "Kiko Home e-commerce composition template", aspect: "wide", platform: "Shopify / Website" },
        { src: "/images/kiko-home/D2_product_card_folded.webp", alt: "Kiko Home folded product card closed and open", aspect: "wide", platform: "Product insert / Gift card" },
        { src: "/images/kiko-home/D3_lookbook_spread.webp", alt: "Kiko Home open lookbook spread", aspect: "wide", platform: "Print lookbook / PDF" },
      ],
    },
    {
      category: "Social Templates",
      description: "Reusable Instagram feed, story, and grid systems designed around fixed image and type zones.",
      count: 3,
      images: [
        { src: "/images/kiko-home/E1_instagram_feed_template.webp", alt: "Kiko Home Instagram Feed post template", aspect: "square", platform: "Instagram Feed" },
        { src: "/images/kiko-home/E2_instagram_story_template.webp", alt: "Kiko Home Instagram Story template on phone screen", aspect: "portrait", platform: "Instagram Story / Reel cover" },
        { src: "/images/kiko-home/E3_instagram_grid_preview.webp", alt: "Kiko Home six-post Instagram grid preview", aspect: "square", platform: "Social planning" },
      ],
    },
    {
      category: "Environmental In Situ",
      description: "Storefront and interior views showing the campaign system deployed as a retail environment, not only a set of flat assets.",
      count: 2,
      images: [
        { src: "/images/kiko-home/F1_storefront_exterior.webp", alt: "Kiko Home storefront exterior with window graphics and fascia sign", aspect: "wide", platform: "Case study / Press" },
        { src: "/images/kiko-home/F2_retail_interior_brand_family.webp", alt: "Kiko Home retail interior with full brand material family", aspect: "wide", platform: "Brand presentation / Press" },
      ],
    },
  ],
  stats: {
    totalAssets: 18,
    categories: 6,
    formats: ["1:1", "2:3", "3:2", "9:16"],
    platforms: ["Retail", "E-commerce", "Instagram", "OOH", "Print"],
  },
  pullQuotes: [
    "The challenge was not to add more decoration, but to make every repeated element work harder: mark, type, color, image crop and layout rhythm.",
    "Applications were designed as a family. Each format has enough independence to feel intentional, while still returning to the same core behaviour.",
  ],
  bodyText: [
    "Kiko Home is a retail brand in a market where visual memory is built quickly and lost just as quickly. The identity had to feel confident enough for launch and restrained enough to grow. The brief was not about scale — it was about repeatability.",
    "The identity work began with proportion. The Slot Mark was treated as an anchor rather than a badge: a geometric solid with a single through-void, designed to sit quietly on product tags and expand with authority across a full-height store window. The mark never decorates — it occupies.",
    "Colour was developed from the brand's own materials and audience cues. Ink, Paper and Clay: three colours with enough contrast to carry any format without relying on a single fashionable shade. The palette makes room for photography without competing with it.",
    "For rollout, the assets were prepared as a working toolkit rather than a static presentation. Every template is grid-faithful. Every format shares the same margin logic, the same zone behaviour, the same mark placement conventions. The result is a system that a team can operate, not just a deck that an agency presents.",
  ],
  nextProject: {
    title: "Foundry Market",
    slug: "foundry-market",
    thumbnail: "/images/foundry-market/A1_brand_world_hero.webp",
    visual: "art-foundry",
    tagline: "Brand story, positioning and art direction for an independent retail concept.",
  },
};

const foundryMarketCase = {
  slug: "foundry-market",
  title: "Foundry Market",
  tagline: "Found with care.",
  serviceType: "brand-story",
  services: ["Brand Story", "Positioning", "Art Direction"],
  client: "Foundry Market",
  sector: ["Independent Retail", "Curated Everyday Objects", "Brand Direction"],
  year: 2025,
  heroImage: "/images/foundry-market/A1_brand_world_hero.webp",
  coverImage: "/images/foundry-market/A1_brand_world_hero.webp",
  coverVisual: "art-foundry",
  subheadline: "Brand story, positioning and art direction for an independent retail concept built around curated everyday objects.",
  launchHighlights: [
    {
      label: "World",
      value: "Raw concrete, dark iron, aged oak, linen, and single-source light define the brand before any campaign asset appears.",
    },
    {
      label: "Narrative",
      value: "Founder-led imagery shows selection, origin, and curation in progress rather than polished retail performance.",
    },
    {
      label: "Direction",
      value: "A working visual register for photographers, content teams, retail environments, brand documents, and social planning.",
    },
  ],
  deliverables: [
    {
      category: "Art Direction & Brand World",
      description: "Definitive reference images establishing the world Foundry Market inhabits: objects, surfaces, light, and space.",
      count: 3,
      images: [
        { src: "/images/foundry-market/A1_brand_world_hero.webp", alt: "Foundry Market curated everyday objects on dark iron surface", aspect: "wide", platform: "Brand document / Editorial" },
        { src: "/images/foundry-market/A2_material_study.webp", alt: "Foundry Market material study with concrete, iron, linen, and oak", aspect: "square", platform: "Art direction reference" },
        { src: "/images/foundry-market/A3_brand_environment.webp", alt: "Foundry Market honest retail environment with concrete floor and sparse shelving", aspect: "wide", platform: "Interior brief / Press" },
      ],
    },
    {
      category: "Founder Story & Narrative",
      description: "Documentary-style images showing the act of curation: selecting, handling, sourcing, and shortlisting objects.",
      count: 3,
      images: [
        { src: "/images/foundry-market/B1_curation_hands.webp", alt: "Working hands holding a plain Cream ceramic cup", aspect: "portrait", platform: "Founder content" },
        { src: "/images/foundry-market/B2_sourcing_origin.webp", alt: "Foundry Market paper bag in a maker workshop origin context", aspect: "wide", platform: "Brand story editorial" },
        { src: "/images/foundry-market/B3_curation_process_overhead.webp", alt: "Overhead curation process with everyday objects under consideration", aspect: "square", platform: "Instagram / Narrative" },
      ],
    },
    {
      category: "Product Art Direction",
      description: "Photography standards for product imagery: single object, object family, and macro material detail.",
      count: 3,
      images: [
        { src: "/images/foundry-market/C1_single_object_hero.webp", alt: "Plain Cream ceramic cup on dark raw concrete", aspect: "square", platform: "Product photography" },
        { src: "/images/foundry-market/C2_object_family.webp", alt: "Seven curated everyday objects arranged on a long aged surface", aspect: "wide", platform: "Collection launch / Editorial" },
        { src: "/images/foundry-market/C3_object_detail_macro.webp", alt: "Macro detail of handmade ceramic cup rim and glaze texture", aspect: "square", platform: "Material detail" },
      ],
    },
    {
      category: "Brand Identity Documentation",
      description: "Guideline-style images documenting the Arch Mark, colour palette, type behaviour, and material applications.",
      count: 3,
      images: [
        { src: "/images/foundry-market/D1_arch_mark_three_grounds.webp", alt: "Foundry Market Arch Mark on Iron, Cream, and Brass grounds", aspect: "square", platform: "Brand guidelines" },
        { src: "/images/foundry-market/D2_mark_on_materials.webp", alt: "Foundry Market Arch Mark stamped, woven, and debossed on material surfaces", aspect: "portrait", platform: "Material applications" },
        { src: "/images/foundry-market/D3_colour_type_specimen.webp", alt: "Foundry Market colour and type specimen sheet", aspect: "wide", platform: "Case study documentation" },
      ],
    },
    {
      category: "Positioning Visuals",
      description: "Images translating the brand's market position into everyday elevation, retail environment, and printed narrative.",
      count: 3,
      images: [
        { src: "/images/foundry-market/E1_positioning_manifesto.webp", alt: "Foundry Market positioning image with five everyday object categories", aspect: "wide", platform: "Press kit / Trade" },
        { src: "/images/foundry-market/E2_retail_concept_space.webp", alt: "Foundry Market retail concept space with sparse shelving and brand sign", aspect: "portrait", platform: "Retail pitching / Press" },
        { src: "/images/foundry-market/E3_brand_document_spread.webp", alt: "Foundry Market brand document open spread on dark iron surface", aspect: "wide", platform: "Brand document" },
      ],
    },
    {
      category: "Content Direction",
      description: "Ongoing social and content references for founder-led moments, brand-led object posts, and story-format voice.",
      count: 3,
      images: [
        { src: "/images/foundry-market/F1_founder_content.webp", alt: "Founder-led morning table content with cup, bag, and hand", aspect: "portrait", platform: "Instagram founder content" },
        { src: "/images/foundry-market/F2_brand_social_content.webp", alt: "Cast-iron mortar and pestle on dark concrete with small Arch Mark", aspect: "square", platform: "Instagram Feed" },
        { src: "/images/foundry-market/F3_story_brand_voice.webp", alt: "Foundry Market Instagram Story brand voice on phone screen", aspect: "portrait", platform: "Instagram Story" },
      ],
    },
  ],
  stats: {
    totalAssets: 18,
    categories: 6,
    formats: ["1:1", "2:3", "3:2"],
    platforms: ["Editorial", "Retail environment", "Instagram", "Press kit", "Brand document"],
  },
  pullQuotes: [
    "The visual direction was built around the act of selection itself: the belief that the right everyday object, treated with the right amount of attention, becomes something more than it was.",
    "The brand voice is in the images, not just in the guidelines.",
  ],
  bodyText: [
    "Foundry Market is an independent retail concept built around curated everyday objects. It is not a department store. It is not a concept store. It is a place where ordinary things — a cup, a bag, a brush, a knife — are chosen with genuine care and placed into a context that makes their quality visible.",
    "Brand story work at Foundry Market began with the act of looking. Before designing a mark or choosing a typeface, we asked: what does this brand see? What does it choose, and why? The photography direction came first — not because images come before systems, but because in this case the visual world was the positioning.",
    "The Arch Mark is a solid filled semicircle. It references a market archway, a kiln mouth, a sun at the horizon, and a stamp of approval. It says almost nothing directly, which is exactly what a mark that stands for curation should do. The work is done by what surrounds it.",
    "For rollout, the deliverable is not a static presentation but a working art direction document — a set of images that a photographer, a social media manager, or a store designer can use to make new work in the brand's register without needing a full brief. The brand voice is in the images, not just in the guidelines.",
  ],
  nextProject: {
    title: "YŌSO 養素",
    slug: "yoso",
    thumbnail: "/images/yoso/07-packaging-set.webp",
    visual: "art-yoso",
    tagline: "Brand identity and packaging for a modern Chinese botanical skincare brand.",
  },
};

const sectorLabels = {
  Beauty: ["Consumer Brands", "Fashion & Beauty"],
  "Food & Drink": ["Hospitality", "Food & Drink"],
  Lifestyle: ["Consumer Brands", "Lifestyle"],
  Retail: ["Retail", "Consumer Goods"],
  Wellness: ["Health", "Wellness"],
  Interiors: ["Architectural Lighting", "Home & Interiors"],
};

const serviceLabels = {
  "Brand Identity": ["Brand Identity", "Brand Direction"],
  "Brand Direction": ["Brand Direction", "Campaign & Communication Design"],
  "Packaging & Product": ["Packaging & Product Visuals", "Brand Identity"],
  "Campaign Design": ["Campaign & Communication Design", "Product Visuals"],
};

function createCaseStudy(project, index) {
  const nextProject = projects[(index + 1) % projects.length];
  const imageRoot = `/images/${project.slug}`;
  const servicesForCase = serviceLabels[project.discipline] || [project.discipline];
  const sectorForCase = sectorLabels[project.sector] || [project.sector];

  return {
    slug: project.slug,
    title: project.title,
    tagline: project.intro,
    services: servicesForCase,
    client: project.client,
    sector: sectorForCase,
    year: Number(project.year) || 2026,
    heroImage: project.coverImage || `${imageRoot}/hero.jpg`,
    coverImage: project.coverImage || `${imageRoot}/cover.jpg`,
    coverVisual: project.visual,
    pullQuotes: [],
    imageGroups: [],
    bodyText: [project.quote],
    collaborators: [],
    nextProject: {
      title: nextProject.title,
      slug: nextProject.slug,
      thumbnail: nextProject.coverImage || `/images/${nextProject.slug}/cover.jpg`,
      visual: nextProject.visual,
      tagline: nextProject.intro,
    },
  };
}

const caseStudies = projects.map((project, index) => {
  if (project.slug === "lattice-beads") return {
    ...createCaseStudy(project, index),
    intro: project.intro,
    tagline: project.quote,
    sector: ["Arts & crafts"],
    services: ["Brand identity", "app design", "App Store art direction"],
  };
  if (project.slug === "yoso") return yosoCase;
  if (project.slug === "folk-solstice") return folkSolsticeCase;
  if (project.slug === "fern-coal") return fernCoalCase;
  if (project.slug === "atlan") return atlanCase;
  if (project.slug === "muru") return muruCase;
  if (project.slug === "brume") return brumeCase;
  if (project.slug === "morrow-coffee") return morrowCoffeeCase;
  if (project.slug === "kiko-home") return kikoHomeCase;
  if (project.slug === "foundry-market") return foundryMarketCase;
  return createCaseStudy(project, index);
});

const newsPosts = [
  {
    slug: "visual-consistency-small-brands",
    title: "How visual consistency helps small brands look larger",
    category: "Brand Systems",
    date: "May 2026",
    readTime: "6 min read",
    excerpt:
      "Why colour, type, packaging and campaign assets should be designed as one connected system for emerging consumer brands.",
    metaDescription:
      "A practical guide to visual consistency for small brands, covering identity systems, packaging, e-commerce images, campaign assets and brand recognition.",
    sections: [
      {
        heading: "Consistency is not sameness",
        paragraphs: [
          "For small brands, visual consistency is often misunderstood as repetition. The goal is not to make every asset identical. The goal is to make every touchpoint feel like it belongs to the same decision-making system. A logo on a box, a product image on Shopify, an Instagram launch tile and a wholesale PDF can all look different while still behaving like one brand.",
          "That matters because emerging brands rarely get unlimited attention. A customer might first see a product in a social post, then again in a search result, then finally on a product page. If each surface looks as though it came from a different team, the brand has to rebuild trust every time. Consistency reduces that friction.",
        ],
      },
      {
        heading: "The parts that need to agree",
        paragraphs: [
          "The most reliable systems align five things: colour, typography, image style, spacing and material cues. Colour gives the brand an immediate memory hook. Type controls tone and hierarchy. Image style tells the audience whether the brand is clinical, tactile, editorial, playful or restrained. Spacing determines whether the work feels considered or improvised. Material cues connect the digital world back to the product in someone's hand.",
          "A small brand does not need a massive guideline document to achieve this. It needs a few rules that show up everywhere: how much margin a layout uses, how product names are set, what kind of shadows appear in photography, how close a crop can get, and when an accent colour is allowed to appear.",
        ],
      },
      {
        heading: "Packaging and digital need to be planned together",
        paragraphs: [
          "Packaging is often designed first, then digital assets are created later as a separate task. That split creates problems. A label that looks elegant on a shelf may not survive a square product crop. A subtle foil detail may disappear in an e-commerce thumbnail. A beautiful box interior may never be photographed in a way that explains the unboxing value.",
          "When packaging and digital are planned together, the brand gains more from every design decision. The colour on the carton can become a campaign ground. A label detail can become a product-page close-up. A shipping insert can become a social post. The system works harder because it was built as one connected visual language.",
        ],
      },
      {
        heading: "Looking larger is really about looking prepared",
        paragraphs: [
          "A small brand looks larger when it appears prepared across more than one context. Customers do not necessarily count the number of assets. They notice whether the brand seems to know what it is doing. A coherent set of images, cards, social templates and product pages signals that care has been taken before the sale.",
          "That confidence is commercial. It helps press understand the story faster, helps retailers imagine the brand on a shelf, and helps customers feel less risk when buying from a young company. Visual consistency is not decoration. It is one of the ways a small brand borrows the trust usually reserved for bigger ones.",
        ],
      },
    ],
  },
  {
    slug: "premium-packaging-without-overdesigning",
    title: "What makes packaging feel premium without over-designing it",
    category: "Packaging",
    date: "May 2026",
    readTime: "7 min read",
    excerpt:
      "Material cues, spacing, restraint and product hierarchy often matter more than decorative complexity in premium packaging design.",
    metaDescription:
      "What makes packaging feel premium? A practical article on restraint, material choices, hierarchy, finishes and product photography for consumer brands.",
    sections: [
      {
        heading: "Premium is usually quieter than people expect",
        paragraphs: [
          "Premium packaging does not have to be ornate. In many categories, the strongest signal is restraint: fewer elements, better spacing, clearer hierarchy and material decisions that can be felt before they are explained. A box can feel expensive because of its weight, the way it opens, the paper texture, or the precision of one small deboss.",
          "Over-design often happens when a brand tries to prove value by adding more. More pattern, more claims, more badges, more finishes. The result can feel busy rather than considered. Premium packaging usually does the opposite. It removes the elements that do not earn their place.",
        ],
      },
      {
        heading: "Hierarchy is the first luxury cue",
        paragraphs: [
          "A premium pack tells the customer what to look at first. The brand name, product name, variant, volume, benefit and legal information cannot all shout at once. Good hierarchy creates calm because the eye knows where to land. This is especially important for small brands, where unfamiliarity already asks the customer to work harder.",
          "The hierarchy should also survive distance. At shelf level, the pack needs one clear read. In a product grid, it needs a thumbnail read. In a close-up, it needs material reward. Designing for those three distances is more useful than adding another decorative layer.",
        ],
      },
      {
        heading: "Materials carry more meaning than graphics",
        paragraphs: [
          "Paper stock, glass colour, closure weight, label texture and the finish of a print process all carry brand meaning. A matte black rigid box says something different from uncoated kraft. A translucent label says something different from a blind emboss. These decisions should come from the brand position, not from what looks fashionable in a mockup.",
          "The best premium packaging systems choose one or two material moments and let them do the work. That might be a heavy cap, a natural paper label, a raking-light deboss, or a precise colour contrast between vessel and carton. The point is not to make the pack expensive for its own sake. The point is to make the brand's standards visible.",
        ],
      },
      {
        heading: "Product visuals complete the premium signal",
        paragraphs: [
          "Packaging rarely communicates by itself. It appears in e-commerce images, retail decks, social posts, gift guides and press emails. If the photography flattens the material quality, the premium signal is weakened. A textured board needs raking light. A glass vessel needs controlled reflections. A subtle label needs macro detail.",
          "This is why packaging and product visuals should be developed together. The image set should explain what the pack feels like, how it opens, why the material choices matter, and how the product behaves in use. Premium is not one static pack shot. It is a sequence of evidence.",
        ],
      },
    ],
  },
  {
    slug: "launch-visuals-before-product-photoshoot",
    title: "Building launch visuals before a product photoshoot",
    category: "Product Visuals",
    date: "May 2026",
    readTime: "6 min read",
    excerpt:
      "How renders, mockups and structured art direction can help a brand prepare its campaign before final production assets arrive.",
    metaDescription:
      "How brands can prepare launch visuals before a photoshoot using renders, mockups, art direction systems and platform-specific image planning.",
    sections: [
      {
        heading: "Launch timelines rarely wait for perfect photography",
        paragraphs: [
          "Many brands reach launch planning before final product photography is ready. Packaging may still be in production. The product may exist only as a prototype. Retailers may need a deck, the website may need placeholder image dimensions, and social planning may need a visual direction weeks before the shoot.",
          "This is where structured launch visuals are useful. They do not replace final photography. They create a visual plan the team can align around before production catches up. Renders, mockups, art direction references and platform-specific layouts help the brand make decisions earlier and avoid designing in a panic at the end.",
        ],
      },
      {
        heading: "Renders are strongest when they have a job",
        paragraphs: [
          "A render should not exist just because it looks polished. It should answer a practical question: what does the product look like on white? How does the full range line up? What does the gift set reveal? What detail needs to be shown on a product page? What image will press use if they only choose one?",
          "When every render has a platform and a crop, the asset library becomes more useful. A Shopify hero, a Google Shopping image, an Instagram Story cover and a wholesale deck visual all ask for different compositions. Planning those formats early prevents one image from being stretched across every need.",
        ],
      },
      {
        heading: "Art direction prevents the shoot from starting cold",
        paragraphs: [
          "The most valuable pre-shoot work is often not the image itself, but the decision behind it. Surface, light, crop, prop logic, negative space, shadow quality and colour temperature can all be defined before the photographer arrives. That gives the shoot a clear standard and reduces vague feedback later.",
          "A strong art direction pack shows what the brand world looks like, what it avoids, and how product images should behave across contexts. It can include reference renders, flatlays, lighting notes, safe zones for text, and examples of image families. The goal is to make the final photography easier to brief and easier to judge.",
        ],
      },
      {
        heading: "The best launch systems are replaceable",
        paragraphs: [
          "Pre-launch visuals should be built so they can be replaced by final photography without breaking the campaign. If a template depends on one exact mockup, the system is fragile. If it depends on clear zones, consistent hierarchy and repeatable image behaviour, the brand can swap in final assets as they arrive.",
          "That flexibility is especially useful for small teams. A launch system might begin with renders, move into studio photography, expand into lifestyle imagery, and then become social templates. When the underlying visual logic is sound, each new asset strengthens the system instead of forcing a redesign.",
        ],
      },
    ],
  },
];

const bySlug = Object.fromEntries(projects.map(project => [project.slug, project]));

export { services, disciplines, sectors, projects, caseStudies, newsPosts, bySlug };
