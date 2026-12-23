// Numbers reference the source plates, in the order of each project's image
// groups in content.js. A plate has one position in the full-screen sequence.
const spread = (format, ...ids) => ({ format, ids });
const text = (title, copy) => ({ title, copy });
const focus = (title, ...details) => ({ title, details });

// A cover is paired with its own paper and ink colours. A colour belongs to
// this presentation, not to a brand's production print specifications.
export const stories = {
  "lattice-beads": {
    paper: "#eaf0e2", ink: "#193c30",
    lead: "This tulip takes 328 beads. You look down to pick up a red one. When you look back, can you still find your place?",
  },
  yoso: {
    hero: 11, paper: "#e0d8ca", ink: "#30271f",
    line: "Botanical skincare from China.",
    lead: "Four formulas, each built around one botanical ingredient. We wanted the care that goes into measuring a dose to be visible before anyone opened the bottle.",
    chapters: [
      spread("panorama", 7),
      text("The first drop", "We traced the shape of a drop as it leaves the pipette and drew a fine circle around it. On a dark ground, the gap between the two outlines keeps the centre open even at the scale of a jar lid."),
      spread("contact", 1, 2),
      { film: true },
      focus("Paper and light",
        [3, "The outline", "The fibres of the uncoated paper show through the drop. A fine line leaves room for that texture."],
        [13, "The name", "The name appears in two scripts beneath the mark. Both share the centre line of the drop."],
        [12, "The impression", "On the cream jar, the lid carries the mark without ink. A low light catches the edge of the impression."]),
      spread("pair", 4, 14),
      text("A shelf in morning light", "Ink stone, mulberry paper and the pale green of cut fennel suggested the colours. A limestone ledge gave the bottles and jars a shared setting while the amber serum caught the sun."),
      spread("inset", 5, 6),
      spread("plain", 8, 9, 10),
      spread("pair", 15, 16),
      spread("panorama", 17)
    ]
  },
  "folk-solstice": {
    hero: 9, paper: "#f4d1b4", ink: "#42261a",
    line: "Twelve weeks of summer.",
    lead: "FOLK’s four sparkling waters would share a shelf for one summer. A different botanical drawing on each label gave a flavour its own place in the family.",
    chapters: [
      spread("pair", 10, 11),
      text("A colour for each flavour", "The drawings needed to hold up both flat and wrapped around a narrow bottle. We placed the two ingredients close enough together to read in a single glance from the front."),
      spread("wide", 8),
      focus("White peach and ginger",
        [4, "On paper", "Peach sets the background colour of SOLSTICE 02. The two outlines separate the smooth fruit from the knotted ginger root."],
        [1, "On the bottle", "An open band at the top and bottom of the label frames the drawing as the paper curves away from the viewer."],
        [3, "In the glass", "A sliver of fruit beside the glass brings the pale colour of the drink back to the label."]),
      spread("plain", 2),
      text("From the table to the box", "Daylight and leaves fill the summer scenes. For the gift set we changed the light completely, using a slate surface and black tissue to set the four label colours against the dark."),
      spread("contact", 12, 5, 13),
      spread("wide", 6),
      spread("pair", 7, 15, 14)
    ]
  },
  "fern-coal": {
    hero: 12, paper: "#20251e", ink: "#f1e7d3",
    line: "A garden after dark.",
    lead: "Fern & Coal pours its candles into three vessels with the same outline. In a garden at dusk, the glow of the wicks draws out the difference between ceramic, concrete and glass.",
    chapters: [
      spread("wide", 6),
      spread("plain", 1, 3, 4),
      spread("plain", 2),
      text("Black on black", "A wordmark pressed into a black lid can disappear in a photograph. We set a strip light at fifteen degrees to the surface so the edges of the letters would cast their own shadows."),
      spread("contact", 5, 8),
      spread("pair", 7, 15),
      focus("Across the day",
        [10, "Morning", "Soft window light on bathroom tile reveals the fine grain of the concrete vessel."],
        [11, "Afternoon", "The ridges of the glass catch the pale light from the winter window. The lit wick puts a second, warmer colour into the frame."],
        [9, "Evening", "The black ceramic almost merges with the sideboard. A line of reflected light keeps its outline visible."]),
      spread("inset", 13, 14, 16),
      spread("phone", 17, 18),
      text("At human scale", "The garden photograph changes shape as it moves into a shop. The tall banner follows one pool of light. A wide wall behind the display brings all three flames back into view."),
      spread("pair", 19, 20),
      spread("contact", 21, 22, 23)
    ]
  },
  atlan: {
    hero: 11, paper: "#24211e", ink: "#eee8db",
    line: "The light a pendant casts.",
    lead: "ATLAN’s pendants were easy to recognise in a showroom. The challenge for the Copenhagen lighting studio was to show an architect what each one would do to a room.",
    chapters: [
      spread("inset", 4, 5),
      focus("Light studies",
        [8, "Plaster", "On the wall, a dark half circle traces the edge of the CAST shade. The pool of light below completes the shape."],
        [6, "Washi", "Backlighting brings individual fibres to the surface. The paper softens the glow around the whole shade."],
        [7, "Brass", "A narrow light across the brushed ring shows the direction of the grain where the cord enters the fitting."]),
      text("A cord and a globe", "We drew the pendant in two strokes. Its vertical line and circle had to fit on a brass ring just 28 mm across and stay recognisable on a specification card across a desk."),
      spread("contact", 1, 2),
      spread("swatch", 3),
      spread("pair", 9, 10, 14),
      text("After dark", "The edge of the light locates a drawing table in a studio and a bedside shelf in a bedroom. For the final collection image we put the four lamps in the same dark space so the pools of light can be compared directly."),
      spread("pair", 12, 13),
      spread("panorama", 15)
    ]
  },
  muru: {
    hero: 11, paper: "#d3c6b2", ink: "#2a261e",
    line: "Stoneware from Helsinki.",
    lead: "How do you convey the weight of a bowl on a screen? For MURU we started with the places where the potter’s fingers have left a trace in the clay.",
    chapters: [
      spread("contact", 6, 7, 9),
      spread("inset", 4, 5),
      text("A maker’s mark", "Two equal circles cross to leave a small lens of space in the middle. Their centres sit just under two thirds of a diameter apart, giving each curve enough room to survive a stamp in soft clay."),
      spread("contact", 1, 2),
      focus("Three surfaces",
        [8, "Stoneware", "The potter presses the mark into the unglazed foot before firing. The clay itself gives the two rings their colour."],
        [10, "Kraft paper", "On the outside of the parcel, a darker print makes the fine outlines visible across the folds."],
        [14, "Linen", "The fine weave of the hanging tag breaks up the ink at the edges of the two rings. We kept the space between the outlines wide enough to stay open."]),
      text("The colours of the kiln", "Clay, ash, iron, fog and oxide gave the studio its five colours. In the photographs, daylight from a single window brings the subtle differences between the glazes into view."),
      spread("swatch", 3),
      spread("pair", 12, 13),
      spread("panorama", 15)
    ]
  },
  brume: {
    hero: 12, paper: "#d4d4ce", ink: "#20211f",
    line: "The air before rain.",
    lead: "BRUME 01 PLUIE recalls the moment before rain reaches coastal stone. A bottle in the fog gave the perfume house in Grasse a photograph of the air it had tried to capture.",
    chapters: [
      spread("pair", 4, 5),
      focus("A narrow reflection",
        [6, "Glass", "A single light catches the corner of the matte black bottle. The remaining edges disappear into the dark."],
        [7, "Brass", "The same light on the machined cap reveals a series of fine circles, each one following the turn of the metal."],
        [9, "Raw materials", "Side light brings out the branching vetiver roots and the small, translucent edges of the resin."]),
      text("An opening", "A circle cut from the middle of a solid diamond leaves a small window. Whatever carries the mark becomes part of it, from the grain of the kraft label to the pale face of a formula card."),
      spread("contact", 1, 2),
      spread("swatch", 3),
      spread("pair", 8, 10, 14),
      text("By window and by flame", "The bathroom window leaves a broad highlight on the cap. At the desk that same highlight shrinks to a single point as the light comes from a candle."),
      spread("pair", 11, 13),
      spread("panorama", 15)
    ]
  },
  "morrow-coffee": {
    hero: 8, paper: "#291d15", ink: "#f5ebdd",
    line: "Morning in East London.",
    lead: "The rim of a cup and the rising sun share an outline. We used that circle to give Morrow Coffee a sign people could recognise from across the street and carry away in their hand.",
    chapters: [
      spread("pair", 4, 5),
      spread("inset", 1, 3, 2),
      focus("The Ring at work",
        [6, "On a sleeve", "A broad stroke survives the grain of the kraft sleeve. The curve of the cup brings its two sides a little closer."],
        [10, "On an apron", "The mark sits high over the pocket so it stays visible from the other side of the counter."],
        [13, "On a stamp", "We shrank the ring to the size of a loyalty stamp. Each return visit fills one more circle."]),
      text("Roast, Milk and Copper", "Roast runs from the front door to the counter. Milk gives the menu paper and takeaway bags the same warmth, with a fine copper rule reserved for the retail coffee bags."),
      spread("pair", 9, 7),
      spread("pair", 11, 12),
      text("Good morning", "The café greeting became the line for the launch posters. We placed it beneath a single large ring and kept the same generous margins on the smaller opening announcements."),
      spread("contact", 14, 15, 16),
      spread("inset", 17, 18)
    ]
  },
  "aurelia-gifting": {
    hero: 1, paper: "#e3d5c4", ink: "#443028",
    line: "The first fold of a gift.",
    lead: "Aurelia wanted a gift to feel familiar by the time it arrived. We used the same soft browns and warm whites in the product image, the folded card and the parcel underneath.",
    singleAlt: "An open Aurelia gift box with a brown ribbon, cream tag and folded card on linen",
    chapters: [
      focus("Inside the parcel",
        [1, "The knot", "A cocoa ribbon gives the eye a starting point. Against the pale card even the small folds at the centre of the knot stand out.", "knot"],
        [1, "The tag", "A small cream tag hangs just below the bow. Its corners distinguish it from the larger card tucked underneath.", "tag"],
        [1, "The edge", "A narrow border of crumpled tissue runs between the folded fabric and the box. The light picks up each crease along the edge.", "fold"]),
      spread("wide", 1)
    ]
  },
  "kiko-home": {
    hero: 17, paper: "#d7cfc5", ink: "#191817",
    line: "A shop window in miniature.",
    lead: "Kiko Home needed a launch identity its team could use as the collection changed. A narrow opening in a solid square gave us a shape for everything from a price tag to a window.",
    chapters: [
      spread("inset", 5, 4),
      focus("A common measure",
        [1, "The mark", "The horizontal slot stays open on all three grounds. The space around it sets the first margin for the rest of the layout."],
        [3, "The grid", "The margin repeats at the sides of the photograph and around the product name. These distances carry over to the wider format."],
        [13, "The template", "The working lookbook pairs a full photograph with space for a two-line heading. The rows of Xs show the retail team how much room a new headline will take."]),
      spread("pair", 2, 6),
      spread("panorama", 7),
      text("In the hand", "On the shopping bag, the rectangle grows to the width of a palm. On a hang tag it becomes a small cut of light beside the price."),
      spread("pair", 8, 9, 10),
      spread("pair", 11, 12),
      text("A changing collection", "Ink, Paper and Clay carry across the shop and its digital displays. A vertical story holds a single scene, while the square feed moves between objects and type."),
      spread("inset", 14, 15, 16),
      spread("panorama", 18)
    ]
  },
  "foundry-market": {
    hero: 1, paper: "#35342d", ink: "#f6efdf",
    line: "The objects we keep.",
    lead: "An ordinary cup can tell you a lot about the person who chose it. For independent retailer Foundry Market, we began with the founder’s hands and followed a selection from the workshop to the shelf.",
    chapters: [
      spread("pair", 4, 5),
      spread("pair", 6, 2),
      spread("panorama", 3),
      focus("Looking closely",
        [9, "The rim", "Light from the side picks up the thin edge where the glaze breaks. At this distance the small variations are easy to see."],
        [7, "The object", "A cream cup stands alone on concrete. The hard surface behind it makes the softness of the lip more apparent."],
        [8, "The family", "The same light travels along a row of objects on aged timber. The space left between them lets the viewer compare their outlines."]),
      spread("pair", 13, 14),
      text("The arch", "The semicircle recalls a kiln mouth and the entrance to a market. It forms a small dark stamp on a bag and a pale silhouette on a screen."),
      spread("pair", 10, 11, 12),
      spread("wide", 15),
      text("An art direction guide", "We collected the material studies, still lifes and founder photographs in a guide for the next shoot. Its opening sequence shows how a single light can follow an object from the maker’s bench to a customer’s morning table."),
      spread("inset", 16, 17, 18)
    ]
  }
};
