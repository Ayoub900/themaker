/**
 * The catalogue as it is seeded. Once the app is running these live in
 * MongoDB and are edited from the dashboard — this file is the starting point,
 * not the source of truth.
 */

export type SeedProduct = {
  slug: string;
  name: string;
  reference: string;
  material: string;
  collection: string;
  summary: string;
  description: string;
  priceCents: number;
  stock: number;
  leadTime: string;
  dimensions: string;
  weight?: string;
  care: string;
  imageSlot: string;
  featured: boolean;
  specs: { label: string; value: string }[];
};

const MADE = "Made to order, 4–6 weeks";

export const products: SeedProduct[] = [
  {
    slug: "bespoke-dual-loop-brass-chandelier",
    name: "Bespoke dual-loop chandelier",
    reference: "06 / 24",
    material: "Brass or copper, hand-pierced",
    collection: "Light",
    summary:
      "A monumental made-to-order chandelier: pierced brass cylinders and sweeping curved arms, with warm inner light and a continuous LED oval.",
    description:
      "A statement piece that joins Moroccan metalwork with contemporary architectural lighting. Made by hand to order, it is built to anchor a large living room, a dining room or a hotel interior.\n\n" +
      "**The silhouette.** An elongated, dual-loop structure: bold cylindrical crowns joined by sweeping curved arms that run across the ceiling.\n\n" +
      "**Hand-piercing (takhram).** Every surface is perforated and engraved by our artisans with traditional hand tools. Lit, the filigree throws geometric patterns of light across the ceiling and walls.\n\n" +
      "**Two layers of light.** Warm light glows inside the pierced cylinders, while a continuous linear LED runs along the lower oval frame — an ambient architectural glow together with the warmth of the handwork.\n\n" +
      "**Made to your project.** Overall size, drop height, metal finish (raw yellow brass, aged patina or red copper) and light colour temperature are all set to your space. Write to us with your room dimensions and we send a fixed price.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — bespoke dual-loop chandelier ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Raw yellow brass, aged patina or red copper" },
      { label: "Work", value: "Hand-pierced and engraved (takhram)" },
      { label: "Light", value: "Warm inner light in the cylinders, continuous LED along the oval" },
      { label: "Made to order", value: "Size, drop height, finish and colour temperature" },
    ],
  },
  {
    slug: "hand-hammered-copper-bathtub",
    name: "Hand-hammered copper bathtub",
    reference: "07 / 24",
    material: "Pure red copper, 2–2.5 mm, hand-hammered",
    collection: "Bath",
    summary:
      "A deep oval freestanding soaking tub, hand-hammered from heavy-gauge pure red copper.",
    description:
      "A bathtub made as a piece of metalwork: traditional handwork with a clean, contemporary line. It is raised from heavy-gauge pure red copper, 2 to 2.5 mm thick, and makes the centrepiece of a bathroom, a boutique hotel suite or a private spa.\n\n" +
      "**Made entirely by hand.** Our metalworkers hammer every tub blow by blow, which gives the surface a soft, organic texture. No two are the same.\n\n" +
      "**Heavy-gauge pure copper.** Thick solid copper is built to last for generations. It holds heat well, so the water stays warm longer, and it does not rust.\n\n" +
      "**An oval made for soaking.** Clean flowing lines, a smooth rounded rim for the neck and back, and a deep basin for a full-body soak.\n\n" +
      "**A living finish.** The warm copper glow catches the light and slowly deepens into a rich patina over the years.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Rinse and wipe dry after use with a soft cloth. Avoid abrasive or acidic cleaners; the patina is part of the finish.",
    imageSlot: "[ product — hand-hammered copper bathtub ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Heavy-gauge pure red copper, 2–2.5 mm" },
      { label: "Style", value: "Deep oval freestanding soaking tub" },
      { label: "Finish", value: "Hand-hammered exterior, smooth-hammered interior" },
      { label: "Drainage", value: "Pre-cut standard drain opening, ready to install" },
    ],
  },
  {
    slug: "star-chandelier",
    name: "Star chandelier",
    reference: "00 / 24",
    material: "Solid brass, hand-pierced",
    collection: "Light",
    summary:
      "A large hand-pierced brass chandelier: a conical crown over a Zellij-inspired star-shaped base.",
    description:
      "A majestic fusion of ancient artistry and geometric elegance. Handcrafted from premium brass, this large statement piece is a masterpiece of traditional metalwork. It comes in two parts: an ornate, conical upper section that steps down to an intricate, multi-pointed star-shaped hexagonal base inspired by Zellij.\n\n" +
      "Every pattern and piercing is hand-punched by our artisans using generations-old techniques, so no two pieces are exactly alike. Lit, the filigree casts a tapestry of light and shadow across the walls and ceiling, a warm and deeply atmospheric light.\n\n" +
      "The solid brass is built to last and develops a beautiful patina over time. It is made for grand entryways, living rooms and dining rooms, or as the architectural highlight of a boutique hotel or traditional home.",
    priceCents: 500_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "Ø 800 mm × 1000 mm high",
    care: "Dust with a soft dry cloth. Mild brass polish if you want it bright again.",
    imageSlot: "[ product — brass star chandelier ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Solid brass" },
      { label: "Work", value: "Hand-punched filigree" },
      { label: "Form", value: "Conical crown, star-shaped hexagonal base" },
      { label: "Size", value: "100 cm high, 80 cm wide" },
    ],
  },
  {
    slug: "moroccan-brass-pendant-light",
    name: "Moroccan brass pendant light",
    reference: "01 / 24",
    material: "Solid brass, hand-pierced",
    collection: "Light",
    summary:
      "A 70 cm hand-pierced brass pendant: a ring of pierced tubes over an onion-shaped lower body and finial.",
    description:
      "An architectural pendant in the Moorish tradition. Handcrafted from solid brass, it rises in multi-tubular sections around a central lantern and narrows into an ornate, onion-shaped lower body that ends in a turned finial.\n\n" +
      "Every surface is covered in traditional openwork, pierced by hand, so no two pieces are exactly alike. Lit, it gives a soft, warm glow and throws intricate shadows across the walls and ceiling.\n\n" +
      "At 70 cm long it is a statement piece for a living room, dining area, hallway or entryway, and it sits as comfortably in a bohemian or eclectic interior as in a traditional or modern one.",
    priceCents: 350_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "700 mm long",
    care: "Dust with a soft dry cloth. Mild brass polish if you want it bright again.",
    imageSlot: "[ product — brass pendant light ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Solid brass" },
      { label: "Work", value: "Hand-pierced openwork" },
      { label: "Form", value: "Multi-tubular body, onion-shaped finial" },
      { label: "Size", value: "70 cm long" },
    ],
  },
  {
    slug: "flamla-pendant-light",
    name: "Flamla pendant light",
    reference: "02 / 24",
    material: "Solid brass, hand-pierced",
    collection: "Light",
    summary:
      "A grand 1.20 m hand-pierced brass pendant: a teardrop-shaped Flamla over cascading pierced tiers.",
    description:
      "A breathtaking statement piece, handcrafted from solid brass. A tall teardrop-shaped Flamla crowns a run of cascading tiers, each one hand-pierced with geometric and floral motifs.\n\n" +
      "Lit, the openwork diffuses a warm, ambient glow and throws intricate shadow patterns across the surrounding walls and ceiling. Every piercing is made by hand, so no two pieces are exactly alike.\n\n" +
      "At 1.20 m high it is made for large spaces and high ceilings: spacious living rooms, grand hallways and entryways, villas, restaurants and boutique hotels.",
    priceCents: 500_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "1200 mm high",
    care: "Dust with a soft dry cloth. Mild brass polish if you want it bright again.",
    imageSlot: "[ product — brass flamla pendant ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Solid brass" },
      { label: "Work", value: "Hand-pierced geometric and floral motifs" },
      { label: "Form", value: "Teardrop Flamla over cascading tiers" },
      { label: "Size", value: "120 cm high" },
    ],
  },
  {
    slug: "damaa-floor-lamp",
    name: "Damâa floor lamp",
    reference: "03 / 24",
    material: "Solid brass, hand-pierced",
    collection: "Light",
    summary:
      "A 1.20 m hand-pierced brass floor lamp in the elongated Damâa, or teardrop, shape, on a turned brass base.",
    description:
      "A floor lamp handcrafted from solid brass and sculpted into the graceful, elongated Damâa — the teardrop — rising from a turned brass base to a slender point. The whole surface is hand-pierced with geometric and floral filigree.\n\n" +
      "Lit, the light filters through the cutouts and casts complex shadow patterns across the surrounding walls and ceiling, a warm and deeply atmospheric light. Every piercing is made by hand, so no two pieces are exactly alike.\n\n" +
      "At 1.20 m high it is a focal point in its own right: a living room, a grand entryway, an empty corner or a hotel lobby. As much a piece of sculpture as a light, it sits well in almost any interior.",
    priceCents: 300_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "1200 mm high",
    care: "Dust with a soft dry cloth. Mild brass polish if you want it bright again.",
    imageSlot: "[ product — brass teardrop floor lamp ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Solid brass" },
      { label: "Work", value: "Hand-pierced geometric and floral filigree" },
      { label: "Form", value: "Elongated teardrop on a turned base" },
      { label: "Size", value: "120 cm high" },
    ],
  },
  {
    slug: "khobza-dome-pendant-light",
    name: "Khobza dome pendant light",
    reference: "04 / 24",
    material: "Solid brass, hand-pierced",
    collection: "Light",
    summary:
      "A 60 cm hand-pierced brass dome pendant, the low round Khobza shape, worked with rosettes and floral piercing.",
    description:
      "A wide, shallow dome in the round Khobza shape, handcrafted from solid brass. Traditional geometric rosettes sit within a field of floral piercing, every perforation chiselled by hand.\n\n" +
      "Lit, the openwork casts warm, intricate shadows across the walls and ceiling, a cosy and enchanting light. The brass keeps a warm metallic sheen and develops a patina over time.\n\n" +
      "At 60 cm across it is a centrepiece for a living room, dining area, entryway or high-ceilinged space, equally at home in a bohemian or a traditional interior.",
    priceCents: 250_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "Ø 600 mm",
    care: "Dust with a soft dry cloth. Mild brass polish if you want it bright again.",
    imageSlot: "[ product — brass dome pendant ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Solid brass" },
      { label: "Work", value: "Hand-chiselled geometric and floral piercing" },
      { label: "Form", value: "Low round dome" },
      { label: "Size", value: "60 cm diameter" },
    ],
  },
  {
    slug: "hammered-copper-verdigris-pendant",
    name: "Hammered copper verdigris pendant",
    reference: "05 / 24",
    material: "Hammered copper, verdigris patina",
    collection: "Light",
    summary:
      "A hand-hammered copper bell pendant, its lower edge finished in a blue-green verdigris patina.",
    description:
      "A bell-shaped pendant raised from copper and hand-hammered all over, so the surface catches and breaks up the light. The lower part of the shade is finished in a deep blue-green verdigris patina, a striking two-tone against the warm bare copper above.\n\n" +
      "Lit, the hammered interior reflects a warm glow down onto the table or floor below. It hangs from a black cord with a brass fitting.\n\n" +
      "Every shade is hammered and patinated by hand, so the texture and the line of the verdigris differ from one piece to the next. It suits a kitchen island, a dining table or a reading corner.",
    priceCents: 130_000,
    stock: 1,
    leadTime: MADE,
    dimensions: "Size on request",
    care: "Dust with a soft dry cloth. Do not polish the verdigris band — it is the finish.",
    imageSlot: "[ product — copper verdigris pendant ]",
    featured: true,
    specs: [
      { label: "Metal", value: "Copper" },
      { label: "Work", value: "Hand-hammered" },
      { label: "Finish", value: "Bare copper with verdigris patina" },
      { label: "Form", value: "Bell shade, black cord, brass fitting" },
    ],
  },
  {
    slug: "teardrop-pierced-brass-pendant-lamp",
    name: "Teardrop pierced brass pendant lamp",
    reference: "08 / 24",
    material: "Solid yellow brass, hand-pierced",
    collection: "Light",
    summary:
      "A hand-chiselled, hand-pierced solid brass pendant in a flowing rounded form, made to hang from a carved Moroccan ceiling.",
    description:
      "An exceptional piece of traditional Moroccan metalwork, made by a master artisan to bring warmth and elegance to a high-end interior.\n\n" +
      "**Pure handcraft.** Solid yellow brass, hand-chiselled and hand-pierced with harmonious geometric and floral patterns inspired by classic Andalusian design.\n\n" +
      "**A seamless form.** A flowing, spherical silhouette, like a teardrop or a single orb, gives the lamp a balanced presence on the ceiling.\n\n" +
      "**Light.** Lit, the piercing throws warm reflections across the walls and ceiling for a calm, refined atmosphere.\n\n" +
      "**At home in plasterwork.** It sits naturally beneath traditional Moroccan gypsum (gebs) ceilings, as a focal point for living rooms, reception areas and hallways.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — teardrop pierced brass pendant ]",
    featured: false,
    specs: [
      { label: "Metal", value: "Solid yellow brass" },
      { label: "Work", value: "Hand-chiselled and hand-pierced" },
      { label: "Form", value: "Seamless teardrop-orb silhouette" },
      { label: "Use", value: "Living rooms, reception areas, hallways" },
    ],
  },
  {
    slug: "teardrop-pierced-brass-table-floor-lamp",
    name: "Teardrop pierced brass table & floor lamp",
    reference: "09 / 24",
    material: "Solid yellow brass, hand-pierced",
    collection: "Light",
    summary:
      "A slender teardrop lamp in hand-pierced solid brass on a polished round brass base, for a table, console or corner.",
    description:
      "A piece that joins the heritage of Moroccan craft with a sleek, flowing modern line. Made by a master artisan to bring warmth and a sense of luxury to any corner of the home.\n\n" +
      "**Pure handcraft.** Solid yellow brass, hand-chiselled and hand-pierced with geometric and floral patterns that show the skill of the maker.\n\n" +
      "**A fluid silhouette.** An elegant teardrop body rises from a sturdy, polished circular brass base that keeps it steady and adds to its presence.\n\n" +
      "**Warm light.** Lit, golden light filters through the fine piercing and casts soft, patterned shadows over nearby walls and surfaces.\n\n" +
      "**Versatile.** Place it on a side table, console or entryway, or in the corner of a living room or bedroom: a striking centrepiece lit or unlit.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Table or floor height on request",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — teardrop brass table lamp ]",
    featured: false,
    specs: [
      { label: "Metal", value: "Solid yellow brass" },
      { label: "Work", value: "Hand-chiselled and hand-pierced" },
      { label: "Base", value: "Polished round brass base" },
      { label: "Placement", value: "Side table, console, entryway or floor corner" },
    ],
  },
  {
    slug: "flamas-pierced-brass-bell-pendant-lamp",
    name: "Flamas pierced brass bell pendant lamp",
    reference: "10 / 24",
    material: "Solid yellow brass, hand-pierced",
    collection: "Light",
    summary:
      "A hand-chiselled, hand-pierced solid brass pendant in a graceful bell shape, for corridors, entryways and living spaces.",
    description:
      "An exquisite piece of traditional Moroccan metalwork, made by a master artisan from high-grade solid yellow brass. Its bell shape brings a note of oriental luxury and warm sophistication to a home.\n\n" +
      "**Pure handcraft.** Intricate hand-chiselled, hand-pierced openwork, made entirely by hand in the tradition of classical Moroccan metal artistry.\n\n" +
      "**A graceful bell.** The smooth profile sends the light downward and diffuses it, casting delicate geometric shadows across the surrounding walls and ceiling.\n\n" +
      "**Warm light.** Lit, it makes a cosy, welcoming atmosphere that sits as well in a traditional interior as in a modern one.\n\n" +
      "**Suited to the architecture.** Made for corridors, entryways, stairwells and intimate living spaces, as a statement piece of lighting.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — flamas brass bell pendant ]",
    featured: false,
    specs: [
      { label: "Metal", value: "Solid yellow brass" },
      { label: "Work", value: "Hand-chiselled and hand-pierced" },
      { label: "Form", value: "Bell shade" },
      { label: "Use", value: "Corridors, entryways, stairwells, living spaces" },
    ],
  },
  {
    slug: "tars-multi-tiered-brass-chandelier",
    name: "Tars multi-tiered brass chandelier",
    reference: "11 / 24",
    material: "Solid yellow brass, hand-pierced",
    collection: "Light",
    summary:
      "A grand multi-tiered pierced brass chandelier, its tiers joined by a wide decorative ring (tars), made for high ceilings and double-height halls.",
    description:
      "A majestic piece of traditional Moroccan metalwork, made by a master artisan from high-grade solid yellow brass. It is designed as the centrepiece of a high ceiling, a double-height atrium or a grand entrance.\n\n" +
      "**Pure handcraft.** Complex hand-chiselled, hand-pierced openwork across several cascading tiers, joined by a horizontal decorative ring (the tars).\n\n" +
      "**Scale and presence.** Made to anchor a large space: it draws the eye upward and fills the room with a warm, enveloping glow.\n\n" +
      "**Light.** Lit, thousands of pierced openings throw intricate geometric shadows over the walls and ceiling.\n\n" +
      "**Architectural harmony.** It complements traditional and transitional interiors with ornate plasterwork: riads, villas, hotel lobbies and great halls.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — tars multi-tiered brass chandelier ]",
    featured: false,
    specs: [
      { label: "Metal", value: "Solid yellow brass" },
      { label: "Work", value: "Hand-chiselled and hand-pierced across several tiers" },
      { label: "Detail", value: "Horizontal decorative ring (tars)" },
      { label: "Use", value: "High ceilings, atriums, entrances, hotel lobbies" },
    ],
  },
  {
    slug: "handcrafted-brass-glass-globe-pendant-light",
    name: "Brass and glass globe pendant light",
    reference: "12 / 24",
    material: "Brass frame, translucent glass panels",
    collection: "Light",
    summary:
      "A handcrafted spherical pendant of translucent glass panels set in a brass framework, capped with polished solid brass.",
    description:
      "A handcrafted spherical pendant light that blends traditional Moroccan craftsmanship with timeless elegance.\n\n" +
      "**Design and materials.** An intricate geometric arrangement of translucent glass panels, held together by a durable brass framework. The fixture is crowned and capped with polished solid brass, balancing warm metallic tones with soft, diffused light.\n\n" +
      "**Artisanal excellence.** Each piece is assembled by master artisans, with exceptional attention to detail in the metalwork and the geometric soldering.\n\n" +
      "**Ambience.** It gives a warm, welcoming glow and intricate patterns of light, making it a statement piece for living rooms, hallways, dining areas and traditional architectural settings.",
    priceCents: 0,
    stock: 0,
    leadTime: "Made to order, quoted per project",
    dimensions: "Made to your dimensions",
    care: "Dust with a soft dry cloth. Leave the brass to develop its patina, or ask us about re-polishing.",
    imageSlot: "[ product — brass and glass globe pendant ]",
    featured: false,
    specs: [
      { label: "Frame", value: "Brass, soldered by hand" },
      { label: "Shade", value: "Translucent glass panels in a geometric pattern" },
      { label: "Finish", value: "Polished solid brass crown and cap" },
      { label: "Use", value: "Living rooms, hallways, dining areas" },
    ],
  },
];
