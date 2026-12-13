// EDIT YOUR PROJECTS HERE.
// "image" is the card picture. "gallery" is what opens: each entry is "path" or ["path", "caption"].
const g = (folder, list) => list.map(x => Array.isArray(x) ? [`images/${folder}/${x[0]}.webp`, x[1]] : `images/${folder}/${x}.webp`);
const work = (title, category, image, text, role, gallery) =>
  ({ title, category, image: `images/${image}.webp`, info: [["The work", text], ["My role", role]], gallery });
const video = (youtube, label) => ({ youtube, label });
const spotify = (show, label) => ({ spotify: show, label });
const note = text => ({ note: text });
const game = (play, label, text) => ({ play, shot: `images/games/${play}.webp`, label, text });
const contest = "I designed this proposal and submitted it to a design contest on Designcontest.com.";

const projects = [
  work("Geneva Conventions: 150 years", "Design", "swiss/wall",
    "Exhibition on conflict photography for the Swiss Embassy in Colombia, 2014.",
    "I designed the panel layouts and timeline, and prepared the files for printing. Photographs © their respective authors.",
    g("swiss", [["wall", "Exhibition mockup"], "panel-1", "panel-2", "panel-3", "panel-4", "panel-5", "panel-6"])),
  work("CIAA law firm", "Branding", "ciaa/cover",
    "Consultoría Integral Abogados Asociados. Client project for lawyer Paola Salas.",
    "I created the brand identity: logo, business cards, letterhead and folder.",
    g("ciaa", ["set", "logo", "cards", "letterhead"])),
  work("Tejiendo Palabras", "Design", "book/card",
    "Bilingual poetry book by María Adelaida Isaza, 2020.",
    "Cover and interior design, prepared for print. Botanical illustrations from free vector resources.",
    g("book", [["mockup", "Book mockup"], "wrap", "title", "contents", "spread-1", "spread-2"])),
  work("Juliana Calle Isaza", "Branding", "juliana/card",
    "Brand identity for a Colombian dermatologist.",
    "I created the logo and printed material.",
    g("juliana", ["set", "logo", "horizontal", "cards", "prescription"])),
  work("Oli Oli", "Design", "olioli/card",
    "Shop graphics for a healthy food company in Bogotá, around 2013.",
    "I designed and printed the vinyl graphics for the company's shops, plus brand pieces, using its existing logo.",
    g("olioli", ["sign", "how", "cereal", "text"])),
  work("Game Fusion", "Branding", "gamefusion/card",
    "Online game store in Malta.",
    "I created the brand identity and social media covers. Game artwork © respective publishers.",
    g("gamefusion", ["logo", "cover-1", "cover-2"])),
  work("Imaquinata", "Branding", "imaquinata/card",
    "A design boutique in Bogotá.",
    "Founder and designer: brand identity and poster design.",
    g("imaquinata", ["balloon", "photo", "wordmark", ["poster", "Poster: a quote by Massimo Vignelli"]])),
  work("Soluciones Calle Botero", "Branding", "scb/card",
    "Contractor company in Medellín: LED lighting, solar energy, maintenance and renovations.",
    "I created all the branding and printed material.",
    g("scb", ["mockup", "logo-h", "logo-v", ["badge", "Staff ID, shown with sample details"], ["lanyard", "Lanyard mockup"]])),
  work("XV Theatre Festival", "Design", "design/festival-cover",
    "Poster for the XV Festival Iberoamericano de Teatro de Bogotá.",
    "Independent proposal: poster design.",
    g("design", ["festival"])),
  work("Consultores Rincón Aguilar", "Design", "rincon/card",
    "Video for Consultores Rincón Aguilar.",
    "Video production.",
    [video("SbpAddd9-hQ", "Consultores Rincón Aguilar video")]),
  work("RC Habitar", "Branding", "rc/cover",
    "Real estate agency in Bogotá, 2015.",
    "I created the brand identity and printed stationery.",
    g("rc", [["set", "Stationery mockup"], "logo", "card", "letterhead"])),
  work("AtoZ Electronics", "Branding", "atoz/card",
    "Voucher and warranty badges, and a Christmas flyer, for an electronics retailer in Malta.",
    "I created these pieces while working at AtoZ Electronics, 2018 to 2021.",
    g("atoz", ["cover", "flyer", "voucher-5", "voucher-20", "voucher-50", "w1-3", "w1-5", "w2-3", "w2-5", "w3-3", "w3-5"]).concat(video("HIBlbr8aB5A", "Promo video for AtoZ Electronics"))),
  work("Serendipia", "Branding", "serendipia/card",
    "Small brand of natural beauty products in Bogotá, around 2018.",
    "I designed the logo.",
    g("serendipia", ["logo", ["mockup", "Product mockup"]])),
  work("La Papelería", "Branding", "papeleria/card",
    "A stationery shop in Bogotá.",
    "Founder and designer: brand identity.",
    g("papeleria", ["logo", ["mockup", "Bag and card mockup"]])),
  { title: "Teaching media, design and web", category: "Teaching", image: "images/teaching/card.webp", banner: "images/teaching/banner.webp",
    info: [["What I teach", "IT/ICT, Media &amp; Design and AP Cybersecurity."],
           ["Curriculum", "A Media &amp; Design curriculum covering graphic design, visual communication and media production."],
           ["Approach", "Project-based learning that connects the classroom with real-world applications, from students' first lines of HTML, CSS and JavaScript."]] },
  work("Student newspapers", "Teaching", "news/card",
    "Two-page A3 newspapers, bringing together stories written in earlier exercises on topics such as sensationalism and fact-checking.",
    "Media &amp; Design teacher.",
    [note("Classroom exercise: some stories are deliberately exaggerated or invented.")].concat(
      g("news", [["worldeye-1", "The World Eye, page 1"], ["worldeye-2", "The World Eye, page 2"], ["cornfield-1", "Cornfield News, page 1"], ["cornfield-2", "Cornfield News, page 2"], ["conway-1", "The Conway Herald, page 1"], ["conway-2", "The Conway Herald, page 2"], ["daily-1", "The Daily News, page 1"], ["daily-2", "The Daily News, page 2"]]))),
  work("Student advertising", "Teaching", "ads/card",
    "Advertisements designed by students for well-known brands.",
    "Media &amp; Design teacher.",
    [note("Student coursework. Not commissioned by or affiliated with the brands shown.")].concat(
      g("ads", ["mcdonalds", "carlsjr", "ryanair", "kfc", "burgerking", "khan"]), video("f9TF95ZEGq4", "Student video"))),
  work("Student podcasts", "Teaching", "ads/podcast",
    "Student-led podcasts from the 2025/2026 Media Studies program, on football culture, the ethics of AI and true crime.",
    "Media &amp; Design teacher.",
    [spotify("1VLQASDLAmTJ0fyexsGvJL", "GAAQ Media Studies Podcasts")]),
  work("Student games", "Teaching", "games/card",
    "8th grade students in Advanced IT built these games to learn advanced HTML and CSS and the basics of JavaScript. They are inspired by the DOS game <i>Where in the World is Carmen Sandiego?</i>",
    "IT teacher.",
    [
      note("A class exercise in advanced HTML and CSS, and JavaScript basics. Play each game on a computer."),
      game("diamonds-of-deception", "Diamonds of Deception", "Paris, 1785: a priceless necklace is at the centre of a deception. Question witnesses and travel to find the culprit."),
      game("who-stole-the-mona-lisa", "Who Stole the Mona Lisa?", "The painting has vanished from the Louvre. Follow witness clues from city to city and name the thief before time runs out."),
      game("global-chase", "Global Chase", "Tutankhamun's golden mask has been stolen. Collect clues around the world and arrest the right suspect against the clock."),
      game("la-femme-rouge", "La Femme Rouge", "A woman in red was seen leaving a museum in Cairo. Investigate city by city to track her down."),
    ]),
  work("Muzeeo", "Proposals", "proposals/muzeeo-cover", "Logo proposal for Muzeeo.", contest,
    g("proposals", [1,2,3,4,5,6].map(n => `muzeeo-${n}`))),
  work("Elliot Nicks Real Estate", "Proposals", "proposals/elliot-cover", "Logo and business card proposal. Contact details are fictional, for the mockup.", contest,
    g("proposals", ["elliot-1", "elliot-2"])),
  work("Higher Perspective", "Proposals", "proposals/higher-cover", "Logo proposal for Higher Perspective.", contest,
    g("proposals", ["higher-1", "higher-2"])),
  work("Avero Talent", "Proposals", "proposals/avero-cover", "Logo proposal for Avero Talent.", contest,
    g("proposals", ["avero-1", "avero-2"])),
  work("Scottsbluff Schools", "Proposals", "proposals/scottsbluff-cover", "Logo proposal for Scottsbluff Schools.", contest,
    g("proposals", ["scottsbluff-1", "scottsbluff-2"])),
  work("Biophysics Week", "Proposals", "proposals/biophysics-cover", "Logo proposal for Biophysics Week.", contest,
    g("proposals", ["biophysics-1"])),
];
const C = { ink:"#14353b", orange:"#f4622f", cream:"#efe5cf", mint:"#6dbb9b", mustard:"#eab23a" };
function poster(i) {
  const [a, b, c] = [["orange","cream","ink"],["mint","ink","cream"],["ink","orange","mint"],["mustard","ink","cream"]][i % 4].map(k => C[k]);
  const shapes = [
    `<circle cx="200" cy="230" r="150" fill="${b}"/><circle cx="200" cy="230" r="95" fill="${a}"/><circle cx="200" cy="230" r="40" fill="${c}"/>`,
    `<path d="M0 380 400 120v110L0 490Z" fill="${b}"/><circle cx="270" cy="150" r="90" fill="${c}"/>`,
    `<rect x="50" y="60" width="130" height="380" fill="${b}"/><circle cx="250" cy="180" r="100" fill="${c}"/><rect x="180" y="330" width="220" height="70" fill="${c}"/>`,
    `<circle cx="200" cy="500" r="260" fill="${b}"/><circle cx="200" cy="500" r="170" fill="${c}"/><circle cx="110" cy="110" r="55" fill="${b}"/>`,
  ];
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="500" fill="${a}"/>${shapes[i % 4]}<path d="M20 30h150M20 30v90M300 470h80v-90" fill="none" stroke="${c}" stroke-width="1.5"/></svg>`;
}
const art = (p, i) => p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy">` : poster(i);
function piece(p, item, n) {
  if (item.note) return `<p class="note">${item.note}</p>`;
  if (item.spotify) return `<figure><iframe class="spotify" src="https://open.spotify.com/embed/show/${item.spotify}" title="${item.label}" allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture" loading="lazy"></iframe><figcaption>${item.label}. <a href="https://open.spotify.com/show/${item.spotify}" target="_blank" rel="noopener">Listen on Spotify</a></figcaption></figure>`;
  if (item.play) return `<figure><h4>${item.label}</h4><p>${item.text}</p><img src="${item.shot}" alt="${item.label}, screenshot"><p class="buttons"><a class="btn" href="games/${item.play}/index.html" target="_blank" rel="noopener">Play the game</a> <a class="btn alt" href="https://github.com/jarias-dg/jarias-dg.github.io/tree/main/games/${item.play}" target="_blank" rel="noopener">View the code</a></p><figcaption>Best played on a computer.</figcaption></figure>`;
  if (item.youtube) return `<figure><iframe src="https://www.youtube-nocookie.com/embed/${item.youtube}" title="${item.label}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><figcaption>${item.label}. <a href="https://youtu.be/${item.youtube}" target="_blank" rel="noopener">Watch on YouTube</a></figcaption></figure>`;
  const [src, caption] = [].concat(item);
  return `<figure><img src="${src}" alt="${caption || `${p.title}, piece ${n + 1}`}" loading="lazy">${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}

const grid = document.querySelector(".grid");
const filters = document.querySelector(".filters");
const dialog = document.querySelector("#project");

function render(filter) {
  grid.innerHTML = "";
  grid.dataset.view = filter;
  projects.forEach((p, i) => {
    if (filter !== "All" && p.category !== filter) return;
    const card = document.createElement("button");
    const banner = filter === "Teaching" && p.banner;
    card.className = banner ? "card banner" : "card";
    card.innerHTML = `<span class="art">${art(banner ? { ...p, image: p.banner } : p, i)}</span><h3>${p.title}</h3><span>${p.category}</span>`;
    card.onclick = () => open(p, i);
    grid.append(card);
  });
}
function open(p, i) {
  dialog.querySelector(".p-art").innerHTML = p.gallery
    ? `<div class="gallery">${p.gallery.map((item, n) => piece(p, item, n)).join("")}</div>`
    : art(p.banner ? { ...p, image: p.banner } : p, i);
  dialog.querySelector("h3").textContent = p.title;
  dialog.querySelector("dl").innerHTML = p.info
    .map(([t, v]) => `<dt>${t}</dt><dd>${v}</dd>`).join("");
  dialog.showModal();
  dialog.scrollTop = 0;
}
["All", ...new Set(projects.map(p => p.category))].forEach(name => {
  const b = document.createElement("button");
  b.textContent = name;
  b.setAttribute("aria-pressed", name === "All");
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    render(name);
  };
  filters.append(b);
});
dialog.onclose = () => { dialog.querySelector(".p-art").innerHTML = ""; };
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
render("All");

// click a picture to see it large; click again for full size, then scroll to move around
const zoom = document.createElement("dialog");
zoom.className = "zoom";
zoom.setAttribute("aria-label", "Enlarged picture");
zoom.innerHTML = `<button class="close" type="button">Close</button><img alt="">`;
document.body.append(zoom);
const big = zoom.querySelector("img");
function enlarge(img) {
  big.src = img.src;
  big.alt = img.alt;
  zoom.classList.remove("full");
  zoom.showModal();
  zoom.scrollTo(0, 0);
}
const art_ = dialog.querySelector(".p-art");
art_.addEventListener("click", e => { if (e.target.tagName === "IMG") enlarge(e.target); });
art_.addEventListener("keydown", e => {
  if (e.target.tagName === "IMG" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); enlarge(e.target); }
});
new MutationObserver(() => art_.querySelectorAll("img").forEach(i => { i.tabIndex = 0; i.setAttribute("role", "button"); i.title = "Click to enlarge"; }))
  .observe(art_, { childList: true, subtree: true });
big.onclick = e => {
  const r = big.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  if (!zoom.classList.toggle("full")) return;
  zoom.scrollTo(x * big.offsetWidth - zoom.clientWidth / 2, y * big.offsetHeight - zoom.clientHeight / 2);
};
zoom.querySelector("button").onclick = () => zoom.close();
zoom.onclick = e => { if (e.target === zoom) zoom.close(); };
