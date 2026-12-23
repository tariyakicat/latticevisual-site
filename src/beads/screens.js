import { codes as code } from "./board.js";

const pine = "#203e32",
  lime = "#d4eb8e",
  muted = "#627168",
  paper = "#f7f8f4",
  white = "#fff",
  sea = "#eaf0e4";
const ink = ["", "#ff947d", "#e1657b", "#bf4149", "#ffdb44", "#f5c3a5", "#24523c", "#9eb53b", "#acdba5"];

const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const text = (x, y, t, s = 24, w = 550, c = pine, anchor = "start") =>
  `<text x="${x}" y="${y}" fill="${c}" font-weight="${w}" font-size="${s}" text-anchor="${anchor}">${t}</text>`;
const mid = (x, y, t, s, w, c) => text(x, y, t, s, w, c, "middle");
const right = (x, y, t, s, w, c) => text(x, y, t, s, w, c, "end");
const rect = (x, y, w, h, r = 0, c = white, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const circle = (x, y, r, c = white) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path = (d, c = pine, w = 3) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const put = (id, x = 0, y = 0, k = 1) =>
  `<use href="#lb-${id}" transform="translate(${x} ${y}) scale(${k})"/>`;
const def = (id, html) => `<g id="lb-${id}">${html}</g>`;
const group = (x, y, s, html, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${html}</g>`;
const pill = (x, y, w, h, t, s = 22, c = white, fg = pine) =>
  rect(x, y, w, h, h / 2, c) + mid(x + w / 2, y + h / 2 + s * 0.34, t, s, 690, fg);
const shadow = 'filter="url(#lb-shadow)"';
const icons = {
  back: "M7 -12 L-5 0 7 12",
  next: "M-7 -12 L5 0 -7 12",
  close: "M-11 -11L11 11 M11 -11 L-11 11",
  tick: "M-12 0L-3 9 13 -9",
  download: "M0 -15V6 M-7 0L0 7 7 0M-14 5V13H14V5",
  expand: "M-14 -5V-14H-5M5 -14H14V-5M14 5V14H5M-5 14H-14V5",
  rotate: "M-11 4A12 12 0 1 0 -9 -9L-14 -4M-14 -14V-4H-4",
  grid: "M-13 -13H13V13H-13ZM-4 -13V13M4 -13V13M-13 -4H13M-13 4H13",
  move: "M0 -15V15M-15 0H15M-5 -10L0 -15 5 -10M-5 10L0 15 5 10M-10 5L-15 0 -10 -5M10 5L15 0 10 -5",
  brush: "M-8 4L7 -13Q15 -17 14 -9L-2 7ZM-8 4Q-15 3 -13 10L-16 14Q-4 16 -2 7",
  eraser: "M-14 4L1 -12Q3 -15 6 -12L15 -3L0 12H-6ZM-6 -3L5 8M0 12H15",
  undo: "M-14 -4H3Q14 -4 14 8M-6 -12L-14 -4 -6 4",
  redo: "M14 -4H-3Q-14 -4 -14 8M6 -12L14 -4 6 4",
  clock: "M0 -13A13 13 0 1 1 -0.01 -13M0 -7V0L5 3",
  lock: "M-10 -2H10V13H-10ZM-6 -2V-8A6 6 0 1 1 6 -8V-2",
  bluetooth: "M-11 -9L9 8 0 16V-16L9 -8 -11 9",
  minus: "M-12 0H12",
  plus: "M-12 0H12M0 -12V12",
};
const icon = (key, x, y, c = pine, size = 1) => group(x, y, size, path(icons[key], c, 3.2));
const small = (key, x, y, r = 27) => circle(x, y, r) + icon(key, x, y, pine, 0.85);
const bar = () =>
  text(33, 43, "9:41", 23, 700, "#27322c") +
  repeat(4, (i) => rect(416 + i * 6, 41 - 4 * (i + 1), 4, 4 * (i + 1), 1, pine)) +
  path("M449 29q10 -9 20 0M453 34q6 -5 12 0M458 39h2", pine, 3.5) +
  rect(480, 26, 28, 14, 4, "none", 'stroke="#203e32" stroke-width="2"') +
  rect(482, 28, 24, 10, 2, pine) +
  rect(510, 30, 3, 6, 1, pine);
const home = () => rect(181, 1178, 178, 7, 4, "#1d2824");
const header = (title, subtitle) =>
  small("back", 49, 111) +
  text(94, 109, title, 29, 770) +
  text(94, 143, subtitle, 20, 520, muted) +
  circle(481, 112, 27) +
  [472, 481, 490].map((x) => circle(x, 112, 2.6, pine)).join("");
function chart(rows, focus = false) {
  const line = repeat(36, (i) => `M${i} 0v35 M0 ${i}h35 `);
  const major = repeat(8, (i) => `M${i * 5} 0v35 M0 ${i * 5}h35 `);
  const fills = ink
    .slice(1)
    .map((colour, j) => {
      const k = j + 1,
        d = rows
          .map((row, y) => [...row].map((v, x) => (+v === k ? `M${x} ${y}h1v1h-1Z` : "")).join(""))
          .join("");
      return `<path fill="${colour}" opacity="${focus && k !== 3 ? 0.22 : 1}" d="${d}"/>`;
    })
    .join("");
  return (
    rect(0, 0, 35, 35, 0, "#fafbf8") +
    rect(0, 0, 35, 35, 0, "url(#lb-checks)") +
    fills +
    path(line, "#687f7038", 0.039) +
    path(major, "#7778ac80", 0.068)
  );
}
const ticks = (x, y, w) =>
  [1, 5, 10, 15, 20, 25, 30, 35]
    .map(
      (n) =>
        mid(x + ((n - 0.5) * w) / 35, y - 15, n, 15, 520, muted) +
        right(x - 9, y + ((n - 0.5) * w) / 35 + 5, n, 15, 520, muted),
    )
    .join("");
const tool = (edit = false) =>
  rect(33, 927 + (edit ? 0 : 151), 474, 75, 38, white, shadow) +
  rect(49, 936 + (edit ? 0 : 151), 138, 57, 29, pine) +
  icon(edit ? "brush" : "move", 80, 965 + (edit ? 0 : 151), lime, 0.86) +
  text(103, 973 + (edit ? 0 : 151), edit ? "Brush" : "Move", 21, 700, white) +
  [edit ? "grid" : "tick", "eraser", "undo", "redo"]
    .map((k, i) => icon(k, 227 + i * 77, 965 + (edit ? 0 : 151), i > 1 ? "#9ca6a1" : pine))
    .join("");
function progress(rows) {
  let grid = rect(0, 317, 540, 743, 0, "#fafbf8");
  const size = 30,
    x0 = -150,
    y0 = 331;
  grid += repeat(23, (y) =>
    repeat(18, (j) => {
      const x = j + 5,
        k = +rows[y][x],
        l = x0 + x * size,
        t = y0 + y * size;
      let s = rect(
        l,
        t,
        size,
        size,
        0,
        k ? ink[k] : "#f8f8f5",
        'fill-opacity="' + (k === 3 ? 1 : 0.23) + '" stroke="#667568" stroke-opacity=".22"',
      );
      if (k === 3) {
        let m = x;
        while (m > 0 && rows[y][m - 1] === "3") m--;
        if (y === 18 && x >= 12 && x < 15)
          s += rect(l, t, size, size, 0, "#edf2e8") + icon("tick", l + 15, t + 15, pine, 0.67);
        else s += mid(l + 15.5, t + 20.5, x - m + 1, 14, 700, white);
      } else if (k) s += mid(l + 15.5, t + 20.5, code[k], 13, 540, "#687467");
      return s;
    }),
  );
  return (
    grid + [7, 10, 13, 16, 19, 22].map((n) => mid(x0 + (n - 0.5) * size, 318, n, 16, 570, muted)).join("")
  );
}
function craft(rows, zoom) {
  return (
    rect(0, 0, 540, 1200, 0, paper) +
    bar() +
    rect(0, 65, 540, 1135, 0, "#eef1e6") +
    rect(0, 65, 540, 1135, 0, "url(#lb-dots)") +
    rect(24, 80, 170, 57, 29) +
    icon("grid", 54, 108, pine, 0.75) +
    text(78, 116, "Pattern", 21, 690) +
    path("M161 106l6 6 6 -6", pine, 2.7) +
    rect(205, 80, 142, 57, 29) +
    icon("clock", 234, 108, pine, 0.77) +
    text(257, 116, "52 min", 21, 640) +
    small("expand", 485, 108) +
    small("rotate", 485, 176) +
    small("lock", 485, 244) +
    (zoom
      ? progress(rows)
      : put("isolate", 48, 424, 12.7) +
        ticks(48, 424, 445) +
        pill(127, 941, 286, 49, "F19 selected", 21, pine, white)) +
    rect(29, 1000, 482, 73, 37, white, shadow) +
    icon("back", 63, 1036, pine, 0.82) +
    rect(103, 1024, 25, 25, 7, ink[3]) +
    text(142, 1045, "F19", 23, 720) +
    text(197, 1045, "128 left", 22, 550, muted) +
    icon("next", 307, 1036, pine, 0.8) +
    rect(346, 1007, 155, 59, 30, pine) +
    icon("tick", 379, 1037, white, 0.78) +
    text(404, 1045, "Done", 22, 700, white) +
    tool(false) +
    home()
  );
}
function LEDs(rows) {
  const lights = rows
    .map((row, y) =>
      [...row].map((k, x) => (+k ? circle(x * 10 + 5, y * 10 + 5, 4.1, ink[+k]) : "")).join(""),
    )
    .join("");
  return (
    rect(-30, -30, 410, 410, 29, "#141917", shadow) +
    rect(-26, -26, 402, 402, 27, "#232725") +
    rect(-8, -8, 366, 366, 17, "#101312") +
    rect(0, 0, 350, 350, 0, "url(#lb-pegs)") +
    lights
  );
}
function settings() {
  return (
    rect(0, 0, 540, 1200, 0, paper) +
    bar() +
    header("Tulip", "35 × 35  ·  8 colours") +
    put("chart", 54, 217, 12.3) +
    rect(0, 66, 540, 1134, 0, "#14362745") +
    rect(0, 400, 540, 832, 39, white) +
    rect(218, 418, 104, 7, 4, "#d6ddd4") +
    text(35, 490, "Light board", 33, 760) +
    small("close", 479, 477) +
    rect(31, 528, 478, 106, 22, paper) +
    icon("bluetooth", 71, 580, pine, 1.15) +
    text(111, 575, "Smart board", 26, 700) +
    text(111, 606, "Connected", 21, 540, muted) +
    rect(419, 564, 58, 30, 8, "none", 'stroke="#203e32" stroke-width="3"') +
    rect(425, 570, 40, 18, 4, pine) +
    rect(480, 572, 5, 13, 2, pine) +
    text(36, 701, "Brightness", 24, 650) +
    rect(37, 745, 463, 8, 4, sea) +
    rect(37, 745, 355, 8, 4, pine) +
    circle(392, 749, 20, pine) +
    circle(392, 749, 16, white) +
    text(36, 829, "Light colour", 24, 650) +
    rect(32, 854, 476, 67, 33, paper) +
    pill(37, 859, 155, 57, "Original", 21, pine, white) +
    mid(270, 897, "White", 21) +
    mid(422, 897, "Custom", 21) +
    text(36, 995, "Orientation", 24, 650) +
    icon("rotate", 464, 987, pine, 0.84) +
    pill(33, 1056, 474, 69, "Disconnect", 24, sea) +
    home()
  );
}
const phone = (id, x, y, s, angle = 0) =>
  group(
    x,
    y,
    s,
    rect(-13, -13, 566, 1226, 70, "#141b19", shadow) +
      rect(-8, -8, 556, 1216, 67, "#0b0e0d") +
      '<g clip-path="url(#lb-rounded)">' +
      put(id) +
      "</g>" +
      rect(195, 14, 150, 37, 20, "#080c0b"),
    angle,
  );
const nav = (selected) =>
  rect(22, 1034, 496, 114, 55, pine) +
  rect(22, 1031, 496, 111, 55, white, 'stroke="#203e32" stroke-width="3"') +
  ["Library", "Design", "Board", "Stock", "Profile"]
    .map((label, i) => {
      const x = 86 + 92 * i;
      return (
        (i === selected ? circle(x, 1068, 27, lime) : "") +
        icon(["grid", "brush", "bluetooth", "plus", "lock"][i], x, 1067, pine, 0.9) +
        mid(x, 1118, label, 18, i === selected ? 790 : 530)
      );
    })
    .join("") +
  home();
const heart = ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"];
const daisy = [
  "00011000",
  "01011010",
  "00111100",
  "11122111",
  "11122111",
  "00111100",
  "01011010",
  "00011000",
];
const sprig = [
  "00000111",
  "00001111",
  "01011110",
  "01101000",
  "01111000",
  "00110011",
  "00011110",
  "00010000",
];
const pixel = (art, c1, c2 = ink[4]) =>
  art
    .map((row, y) =>
      [...row].map((v, x) => (+v ? rect(x * 10, y * 10, 10, 10, 0.8, +v === 1 ? c1 : c2) : "")).join(""),
    )
    .join("");
function library() {
  return (
    rect(0, 0, 540, 1200, 0, paper) +
    bar() +
    text(30, 147, "Pattern library", 43, 800) +
    pill(24, 189, 130, 53, "All", 23, pine, white) +
    pill(170, 189, 149, 53, "Saved", 23, sea) +
    pill(333, 189, 178, 53, "My designs", 22, sea) +
    ["Tulip", "Heart", "Daisy", "Sprig"]
      .map((title, i) => {
        const card =
          rect(0, 0, 236, 327, 22, white) +
          rect(8, 8, 220, 222, 16, [sea, "#f6e6e5", "#f5efdc", "#e8efdb"][i]) +
          [
            put("chart", 18, 19, 5.7),
            group(49, 70, 1.72, pixel(heart, ink[3])),
            group(48, 46, 1.75, pixel(daisy, white)),
            group(49, 45, 1.7, pixel(sprig, ink[6])),
          ][i] +
          text(17, 268, title, 26, 730) +
          text(17, 302, ["35 × 35", "8 × 6", "8 × 8", "8 × 8"][i], 20, 540, muted);
        return group(25 + 254 * (i % 2), 278 + 350 * Math.floor(i / 2), 1, card);
      })
      .join("") +
    nav(0)
  );
}
function stock(rows) {
  return (
    rect(0, 0, 540, 1200, 0, paper) +
    bar() +
    text(30, 147, "Bead stock", 43, 800) +
    rect(26, 186, 488, 188, 32, pine) +
    text(53, 239, "Tulip", 27, 690, lime) +
    text(53, 306, "328 beads", 50, 830, white) +
    text(53, 345, "8 colours needed", 22, 520, white) +
    put("chart", 357, 208, 4.1) +
    text(38, 434, "Colour", 21, 650, muted) +
    right(492, 434, "Needed", 21, 650, muted) +
    [3, 1, 2, 7, 8, 4, 6, 5]
      .map((k, i) => {
        const y = 482 + i * 67,
          n = rows.join("").split(String(k)).length - 1;
        return (
          circle(60, y, 20, ink[k]) +
          circle(60, y, 8, paper) +
          text(103, y + 9, code[k], 25, 720) +
          right(489, y + 9, n, 25, 690) +
          path("M33 " + (y + 33) + "h469", "#dfe5de", 1.4)
        );
      })
      .join("") +
    nav(3)
  );
}
function scan() {
  return (
    rect(0, 0, 540, 1200, 0, paper) +
    bar() +
    header("Pattern scan", "From an image") +
    rect(27, 207, 486, 530, 30, white) +
    put("chart", 59, 263, 12) +
    path("M49 311v-58h57M435 253h56v58M49 635v58h57M435 693h56v-58", pine, 6) +
    rect(48, 494, 445, 5, 2, pine) +
    text(34, 805, "Grid detected", 31, 740) +
    text(34, 852, "35 × 35  ·  8 colours", 25, 550, muted) +
    [4, 6, 7, 1, 2, 3, 5, 8].map((k, i) => circle(57 + i * 61, 932, 24, ink[k])).join("") +
    pill(33, 1038, 474, 87, "Open in editor", 27, pine, white) +
    home()
  );
}
function poster(id, dark, a, b, subtitle, tilt) {
  const fg = dark ? lime : pine,
    bg = dark ? pine : lime;
  return (
    rect(0, 0, 600, 1300, 0, bg) +
    rect(0, 0, 600, 1300, 0, "url(#lb-campaignDots)") +
    text(42, 93, a, 69, 820, fg) +
    text(42, 161, b, 69, 820, fg) +
    text(45, 221, subtitle, 27, 560, dark ? white : pine) +
    phone(id, tilt < 0 ? 68 : 108, tilt < 0 ? 306 : 285, 0.79, tilt)
  );
}
export function screenLibrary(rows) {
  const data = {
    chart: chart(rows),
    isolate: chart(rows, true),
    focus: craft(rows, false),
    progress: craft(rows, true),
    leds: LEDs(rows),
    controls: settings(),
    paired: put("leds", 56, 89, 1.21) + phone("controls", 423, 164, 0.465),
    shelf: library(),
    inventory: stock(rows),
    recognise: scan(),
    library: poster("shelf", false, "Find a", "pattern.", "Save a favourite for later.", -2.5),
    stock: poster("inventory", true, "Check your", "stock.", "Count the beads you need.", 2.5),
    scan: poster("recognise", false, "Scan a", "pattern.", "Turn an image into a grid.", -2.5),
    connect: poster("controls", true, "Light up", "the board.", "Follow one colour at a time.", 2.5),
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute;overflow:hidden"><defs>
<filter id="lb-shadow" x="-50%" y="-50%" width="220%" height="230%"><feDropShadow dx="5" dy="13" stdDeviation="15" flood-color="#0b2816" flood-opacity=".22"/></filter>
<clipPath id="lb-rounded"><rect width="540" height="1200" rx="57"/></clipPath>
<pattern id="lb-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.7" fill="#385637" opacity=".22"/></pattern>
<pattern id="lb-pegs" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="4" fill="#202127"/></pattern>
<pattern id="lb-checks" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 0H1V1H0ZM1 1H2V2H1Z" fill="#e9eee7"/></pattern>
<pattern id="lb-campaignDots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="2.1" fill="#809d47" opacity=".34"/></pattern>
${Object.entries(data)
  .map(([id, markup]) => def(id, markup))
  .join("")}</defs></svg>`;
}
