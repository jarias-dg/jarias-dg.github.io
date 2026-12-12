// EDIT YOUR PROJECTS HERE.
// Put a picture in the images folder and write its path in "image", e.g. "images/poster.jpg".
// While "image" is empty, a placeholder poster is drawn.
const projects = [
  { title: "Brand identity",  category: "Branding",      image: "" },
  { title: "Event posters",   category: "Design",        image: "" },
  { title: "Street series",   category: "Photography",   image: "" },
  { title: "Class showcase",  category: "With students", image: "" },
  { title: "Editorial layout",category: "Design",        image: "" },
  { title: "Logo system",     category: "Branding",      image: "" },
  { title: "Portraits",       category: "Photography",   image: "" },
  { title: "Student websites",category: "With students", image: "" },
];
// Add these to any project above to fill in its page.
const defaults = {
  challenge: "What was the problem or brief?",
  role: "What did you do? For student work, say what the students made.",
  process: "Sketches, tests and decisions.",
  result: "What came out of it, and what did you learn?",
};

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

const grid = document.querySelector(".grid");
const filters = document.querySelector(".filters");
const dialog = document.querySelector("#project");

function render(filter) {
  grid.innerHTML = "";
  projects.forEach((p, i) => {
    if (filter !== "All" && p.category !== filter) return;
    const card = document.createElement("button");
    card.className = "card";
    card.innerHTML = `<span class="art">${art(p, i)}</span><h3>${p.title}</h3><span>${p.category}</span>`;
    card.onclick = () => open(p, i);
    grid.append(card);
  });
}
function open(p, i) {
  const d = { ...defaults, ...p };
  dialog.querySelector(".p-art").innerHTML = art(p, i);
  dialog.querySelector("h3").textContent = p.title;
  dialog.querySelector("dl").innerHTML = [["The challenge", d.challenge], ["My role", d.role], ["Process", d.process], ["Result", d.result]]
    .map(([t, v]) => `<dt>${t}</dt><dd>${v}</dd>`).join("");
  dialog.showModal();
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
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
render("All");
