const API_BASE_URL = "https://portfolio-backend-production-95d118f1.up.railway.app";

const CONFIG = {
  form: API_BASE_URL ? API_BASE_URL + "/api/contact" : "",
  contributions: API_BASE_URL ? API_BASE_URL + "/api/contributions" : "",
  spotify: "",
  visits: API_BASE_URL ? API_BASE_URL + "/api/visits" : ""
};

const projects = [
  {
    name: "Roamify",
    description:
      "A full stack tour management platform. Admins manage tours, locations, lodging and transport; customers browse and book trips.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    cover: "images/roamify.svg",
    link: "https://github.com/methodmystic/roamify-tour-management"
  },
  {
    name: "AgriCoop",
    description:
      "A farmer-first platform for selling produce directly, registering farmland and getting AI-assisted crop diagnosis.",
    tags: ["Java", "MySQL", "Tailwind CSS"],
    cover: "images/agricoop.jpg",
    link: "https://github.com/methodmystic/Agricoop"
  }
];

const techStack = [
  "Java", "C++", "Python", "JavaScript", "HTML5", "CSS3",
  "Spring Boot", "Hibernate", "PostgreSQL", "MongoDB", "Docker",
  "Vercel", "Netlify", "Firebase", "Supabase", "Maven", "Git",
  "GitHub", "IntelliJ IDEA", "VS Code", "Eclipse", "Postman",
  "Apache Tomcat", "Figma", "Canva"
];

const fallbackContributions = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  4, 4, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 2, 0, 0, 0, 0, 0, 0, 4, 2, 1, 1,
  0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1,
  1, 2, 2, 1, 0, 1, 1, 0, 1, 0, 0, 2, 0, 1, 1, 0, 0, 2, 0, 1, 1, 0, 1, 1, 0, 0,
  2, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 3, 0, 0, 1, 0, 0, 0, 0, 4, 0, 0,
  0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 2, 1, 0, 0,
  2, 0, 1, 4, 2, 2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1,
  0, 0, 0, 0, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 0, 0, 1, 0, 4, 4, 3, 4, 2, 4, 1,
  4, 4, 1, 4, 1, 3, 1, 4, 1, 3, 1, 1, 0, 0, 0, 0, 3, 0, 0, 0, 0, 1, 1, 0, 0, 0,
  0, 0, 0, 3, 4, 0, 0, 0, 0, 0, 0, 4, 0, 1, 1, 1, 3, 0, 0, 0, 0, 0, 0, 1, 0, 0,
  0, 0, 0, 0, 0, 0
];

function getById(id) {
  return document.getElementById(id);
}

function renderIcon(name) {
  if (SVG_ICONS[name]) {
    const [pathData, color] = SVG_ICONS[name];
    return (
      `<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="${name}" fill="${color}">` +
      `<title>${name}</title><path d="${pathData}"/></svg>`
    );
  }
  if (IMAGE_ICONS[name]) {
    return `<img class="ic" src="${IMAGE_ICONS[name]}" alt="${name}" title="${name}">`;
  }
  return `<span>${name}</span>`;
}

function renderIcons(names) {
  return names.map(renderIcon).join("");
}

function createProjectCard(project) {
  return (
    `<a class="card" href="${project.link}" target="_blank" rel="noopener">` +
      `<img class="cover" src="${project.cover}" alt="${project.name} cover">` +
      `<div class="body">` +
        `<h3>${project.name}</h3>` +
        `<p>${project.description}</p>` +
        `<div class="chips mini">${renderIcons(project.tags)}</div>` +
      `</div>` +
    `</a>`
  );
}

getById("featured").innerHTML = projects.slice(0, 2).map(createProjectCard).join("");
getById("all").innerHTML = projects.map((p) => `<div class="big">${createProjectCard(p)}</div>`).join("");
getById("stack").innerHTML = renderIcons(techStack);

document.querySelectorAll("[data-i]").forEach((link) => {
  const iconName = link.dataset.i;
  link.innerHTML = iconName === "in" ? "<b>in</b>" : renderIcon(iconName);
});

function handleRoute() {
  const hash = location.hash.slice(1);
  const activeView = ["projects", "blogs"].includes(hash) ? hash : "home";

  ["home", "projects", "blogs"].forEach((view) => {
    getById("v-" + view).hidden = view !== activeView;
  });

  document.querySelectorAll("nav a").forEach((navLink) => {
    if (navLink.hash === "#" + activeView) {
      navLink.setAttribute("aria-current", "page");
    } else {
      navLink.removeAttribute("aria-current");
    }
  });

  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", handleRoute);
handleRoute();

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return response.json();
}

function drawContributionGraph(levels, note, startDayPadding = 0) {
  const opacities = [0.08, 0.3, 0.5, 0.7, 1];
  const emptyCells = '<i style="visibility:hidden"></i>'.repeat(startDayPadding);
  const cells = levels
    .map((level) => `<i style="opacity:${opacities[level]}"></i>`)
    .join("");

  getById("graph").innerHTML = emptyCells + cells;
  getById("total").textContent = note;
}

drawContributionGraph(
  fallbackContributions,
  "339 contributions in the last year, as of 25 Dec 2026",
  0
);

const fallbackApiUrl =
  "https://github-contributions-api.jogruber.de/v4/methodmystic?y=last";

function loadContributions(url) {
  return fetchJSON(url).then((data) => {
    const levels = data.contributions.map((day) => day.level);
    const totalText = data.total.lastYear + " contributions in the last year";
    const firstDayOffset = new Date(data.contributions[0].date).getUTCDay();
    drawContributionGraph(levels, totalText, firstDayOffset);
  });
}

loadContributions(CONFIG.contributions || fallbackApiUrl).catch(() => {
  if (CONFIG.contributions) {
    loadContributions(fallbackApiUrl).catch(() => {});
  }
});

if (CONFIG.spotify) {
  fetchJSON(CONFIG.spotify)
    .then((data) => {
      getById("spotify").textContent = data.song
        ? `Listening to ${data.song} by ${data.artist}`
        : "Not listening to Spotify right now.";
    })
    .catch(() => {});
}

const visitsUrl =
  CONFIG.visits || "https://api.counterapi.dev/v1/methodmystic-portfolio/visits/up";

fetchJSON(visitsUrl)
  .then((data) => {
    getById("visits").textContent = "Visitors #" + data.count;
  })
  .catch(() => {});

getById("form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const statusEl = getById("status");

  if (!CONFIG.form) {
    statusEl.textContent = "The form isn’t connected yet. Please reach me on LinkedIn.";
    return;
  }

  try {
    const response = await fetch(CONFIG.form, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error("Form submit failed");
    }

    form.reset();
    statusEl.textContent = "Message sent.";
  } catch (err) {
    statusEl.textContent = "Message not sent. Try again or use LinkedIn.";
  }
});

const root = document.documentElement;
try {
  root.dataset.theme = localStorage.getItem("theme") || "dark";
} catch (err) {
  root.dataset.theme = "dark";
}

getById("mode").addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = nextTheme;
  try {
    localStorage.setItem("theme", nextTheme);
  } catch (err) {}
});

const searchItems = [
  ["Home", "#home"],
  ["Projects", "#projects"],
  ["Blogs", "#blogs"],
  ...projects.map((p) => [p.name, "#projects"])
];

function renderSearchResults() {
  const query = getById("q").value.toLowerCase();
  const matches = searchItems.filter(([label]) => label.toLowerCase().includes(query));

  getById("hits").innerHTML = matches.length
    ? matches.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")
    : '<p class="mute">No matches. Try a project name.</p>';
}

function openSearchModal() {
  getById("q").value = "";
  renderSearchResults();
  getById("box").showModal();
}

getById("find").addEventListener("click", openSearchModal);
getById("q").addEventListener("input", renderSearchResults);

getById("box").addEventListener("click", (event) => {
  if (event.target.closest("a") || event.target === getById("box")) {
    getById("box").close();
  }
});

window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!getById("box").open) {
      openSearchModal();
    }
  }
});
