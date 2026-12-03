/**
 * The photographs the seeded catalogue and journal start with. Each `id` is a
 * file name in the upload folder (`uploads/`, committed with the repo), so a
 * fresh database seeded from a fresh clone shows the same pictures.
 *
 * Only used when a piece is first created — re-seeding never replaces a
 * photograph chosen since in the dashboard. Stock photography is credited in
 * public/images/CREDITS.md.
 */

type SeedImage = { id: string; alt: string };

export const postImages: Record<string, SeedImage> = {
  "why-we-stopped-plating-anything": { id: "16f343b69bd76e2ab9710578.jpg", alt: "An old ornate door handle on weathered wood" },
  "anatomy-of-a-forged-bowl": { id: "4113786dd8fe87a48294e658.jpg", alt: "A hand holding a shallow hammered brass bowl" },
  "notes-on-repairing-other-peoples-work": { id: "d37779c39463544e7da32d20.jpg", alt: "Old hinges, latches and hardware hung on a workshop wall" },
  "what-a-commission-actually-costs": { id: "8076dd45efb09544e439bd42.jpg", alt: "Tools and drawings pinned to a dark workshop wall" },
  "living-with-a-patina": { id: "b0d6a2471887340216a2c853.jpg", alt: "An old brass coffee pot with an engraved pattern" },
  "a-north-facing-window": { id: "3fe44760072d060f7e43d778.jpg", alt: "A workbench and tools under a window in a rustic workshop" },
  "moroccan-brass-lamps-guide": { id: "83814be0384759b9cbee2698.jpg", alt: "Pierced metal lanterns glowing in a dark room" },
  "how-moroccan-lamps-are-hand-pierced": { id: "ce358966e00f93db3cb7f1fb.jpg", alt: "A craftsman sitting at a low anvil, hammering a punch into metal" },
  "moroccan-chandelier-size-guide": { id: "8aeddb6468d171fa59da8452.jpg", alt: "A dining table and chairs under a hanging chandelier" },
  "real-vs-machine-made-moroccan-lamps": { id: "55e8164c4516316e8b24c131.jpg", alt: "Close-up of a pierced metal lamp shade with light showing through the openings" },
  "best-bulb-for-moroccan-lamps": { id: "747d2940eb76b042f62cf319.jpg", alt: "A clear filament bulb glowing warm in the dark" },
  "how-to-clean-a-moroccan-brass-lamp": { id: "d759d6019702053740c26e67.jpg", alt: "A decorative brass lantern hanging from the ceiling" },
  "brass-care-guide": { id: "d86d11a256576debe360863d.jpg", alt: "Polished brass lidded vessels crowded together on a shelf" },
  "brass-bronze-copper-difference": { id: "75f32a5d01e0fbca9c3dbc1a.jpg", alt: "Copper pots and pans on a stove" },
  "moroccan-metalwork-guide": { id: "3b38693f71d176c6620bd3ba.jpg", alt: "A craftsman chasing a pattern into a metal tray" },
  "buying-handmade-metalwork-marrakech": { id: "c84ae4fdf6acdabe5611a358.jpg", alt: "A Moroccan shop hung with lamps and crafts" },
  "shipping-a-moroccan-chandelier-abroad": { id: "8db60b7deb5b4589753eef00.jpg", alt: "A brown cardboard shipping box on a white surface" },
};

export const productImages: Record<string, SeedImage[]> = {
  "star-chandelier": [
    { id: "6abd4bcca1eabc363cb7c30d.jpg", alt: "Hand-pierced brass star chandelier, lit, hanging in the workshop" },
  ],
  "moroccan-brass-pendant-light": [
    { id: "0419656e59e4e4313cb35a6c.jpg", alt: "Hand-pierced Moroccan brass pendant light hanging from a ceiling rose" },
  ],
  "flamla-pendant-light": [
    { id: "66dd0ca005180cd59024cbd3.jpg", alt: "Tall teardrop-shaped hand-pierced brass Flamla pendant, lit, in the showroom" },
  ],
  "damaa-floor-lamp": [
    { id: "977e9274434b1b84c40319ad.jpg", alt: "Tall hand-pierced brass teardrop floor lamp, lit, in the workshop" },
  ],
  "khobza-dome-pendant-light": [
    { id: "6963b29bcc8b85e8bceb98d9.jpg", alt: "Round hand-pierced brass dome pendant, lit, among other lamps in the showroom" },
  ],
  "hammered-copper-verdigris-pendant": [
    { id: "69f37a6ebdff77666f68dd99.jpg", alt: "Hammered copper bell pendant with a blue-green verdigris band, lit, hanging by a window" },
  ],
  "bespoke-dual-loop-brass-chandelier": [
    { id: "51308af04c19ef6098460b6d.jpg", alt: "Long hand-pierced brass chandelier with two cylinder crowns and a lit oval loop over a dining table" },
    { id: "8c4dfd7d58061abe8f730250.jpg", alt: "The same pierced brass chandelier seen from the living room, its curved arms and LED oval glowing" },
    { id: "a8ec890d202ff9cf4ad74a14.jpg", alt: "Full span of the pierced brass chandelier, lit, casting patterns across the ceiling" },
  ],
  "hand-hammered-copper-bathtub": [
    { id: "e5d296b826d03c18fdf911a8.jpg", alt: "Oval hand-hammered copper freestanding bathtub seen from the side, in the workshop" },
    { id: "4b88218298ffec9c7b07279c.jpg", alt: "Hammered copper slipper bathtub with a raised back, in front of a copperware shop in the medina" },
  ],
  "teardrop-pierced-brass-pendant-lamp": [
    { id: "2d9b6f0e4a8c1357be902d46.jpg", alt: "Round hand-pierced brass pendant hanging from a carved white plaster ceiling medallion" },
    { id: "f41a7c3e95d02b68a7e1c093.jpg", alt: "The pierced brass pendant lit, its filigree glowing against the plasterwork ceiling" },
    { id: "09e5b2d7c4f8a136d0b7e582.jpg", alt: "The pendant seen from below, its fine floral piercing and brass base plate" },
  ],
  "flamas-pierced-brass-bell-pendant-lamp": [
    { id: "a6c3e81f27d94b05c8f1d37e.jpg", alt: "Pierced brass bell pendant hanging from a carved plaster rosette in a corridor, with a brass wall light beside it" },
    { id: "5e0b94d2a7f6183c4d9e2a61.jpg", alt: "The bell pendant lit in the corridor, its filigree glowing under the carved plaster ceiling" },
    { id: "c18d7a35e9b402f6a3d58b90.jpg", alt: "The underside of the brass bell pendant, with its fine floral and rosette piercing" },
  ],
  "tars-multi-tiered-brass-chandelier": [
    { id: "7c1f4e9a2b6d8035a1e4f927.jpg", alt: "Tall multi-tiered pierced brass chandelier lit, hanging in a double-height hall with carved plaster walls" },
    { id: "b3d85a60e7c2914f0a6d3c58.jpg", alt: "The chandelier seen from below, its wide ring and cascading pierced tiers glowing under a plaster ceiling" },
  ],
  "teardrop-pierced-brass-table-floor-lamp": [
    { id: "e7a2d94c10b85f3a6c7d1e08.jpg", alt: "Lit teardrop pierced brass lamp on a polished brass base, standing on a marble sill in a living room" },
    { id: "3f68b1a9d5c2e047a9b3f6d1.jpg", alt: "The same teardrop brass lamp unlit, its fine floral piercing and round brass base on the marble sill" },
  ],
  "handcrafted-brass-glass-globe-pendant-light": [
    { id: "8d3a6f1c9e24b705a2c8e417.jpg", alt: "Lit globe pendant of glass panels in a brass frame, glowing under a carved plaster ceiling" },
    { id: "1b7e5c92a8d40f63e9a1d584.jpg", alt: "The brass and glass globe pendant unlit, hanging below an ornate carved plaster ceiling" },
    { id: "f6a29d0c3b7e5184c2d9a073.jpg", alt: "The underside of the globe pendant, with its polished brass cap and geometric glass panels" },
  ],
};
