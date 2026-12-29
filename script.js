// Builds both pages from the content in projects.js.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Shows an image or GIF, or a placeholder until the file exists in /images.
function picture(file, label = "Image") {
  const box = el("div", "picture");
  const img = el("img");
  img.alt = "";
  img.onerror = () => {
    const placeholder = el("div", "placeholder");
    placeholder.append(el("strong", "", `${label} placeholder`), el("span", "", `images/${file}`));
    img.replaceWith(placeholder);
  };
  img.src = `images/${encodeURIComponent(file)}`;
  box.append(img);
  return box;
}

// Accepts a plain link, an <iframe> embed code, or a Tableau Public embed code.
// Returns "" if there is no valid link.
function embedUrl(value) {
  const code = new DOMParser().parseFromString(value, "text/html");
  const tableau = code.querySelector('.tableauPlaceholder param[name="name"]');
  if (tableau) {
    return `https://public.tableau.com/views/${tableau.getAttribute("value")}?:showVizHome=no&:embed=y`;
  }
  const frame = code.querySelector("iframe");
  const address = frame ? frame.getAttribute("src") || "" : value.trim();
  return /^https:\/\/\S+$/i.test(address) ? address : "";
}

// Tableau dashboards have a fixed size, which is written in their embed code.
function useTableauSize(box, value) {
  const widths = [...value.matchAll(/style\.width='(\d+px)'/g)];
  const heights = [...value.matchAll(/style\.height='(\d+px)'/g)];
  if (!widths.length || !heights.length) return;
  box.classList.add("tableau");
  box.style.setProperty("--width", widths[0][1]);
  box.style.setProperty("--height", heights[0][1]);
  box.style.setProperty("--phone-height", heights[heights.length - 1][1]);
}

// Shows a live Streamlit app. "embed=true" hides Streamlit's own menu.
// "/~/+/" loads the app itself: Streamlit's normal embed page shrinks to 150px tall on computers.
function streamlitApp(project) {
  const box = el("div", "picture embed app");
  const url = new URL("/~/+/", project.app);
  url.searchParams.set("embed", "true");
  const frame = el("iframe");
  frame.title = `${project.title} (interactive app)`;
  frame.allowFullscreen = true;
  frame.src = url.href;
  box.append(frame);
  return box;
}

// Shows the live Power BI or Tableau report, or a placeholder until a link is added.
function report(project) {
  const box = el("div", "picture embed");
  const url = embedUrl(project.powerbi);
  if (url) {
    const frame = el("iframe");
    frame.title = `${project.title} (interactive report)`;
    frame.allowFullscreen = true;
    frame.src = url;
    box.append(frame);
    useTableauSize(box, project.powerbi);
  } else {
    const placeholder = el("div", "placeholder");
    const help = project.powerbi.trim()
      ? "This link doesn't work. It should start with https://"
      : "Paste your link into the powerbi line for this project in projects.js";
    placeholder.append(el("strong", "", "Power BI report placeholder"), el("span", "", help));
    box.append(placeholder);
  }
  return box;
}

// Shows the project's GIF at its own shape, without cropping it.
function animation(project) {
  const box = picture(project.gif, "GIF");
  box.classList.add("gif");
  box.querySelector("img").alt = `Animated demo of ${project.title}`;
  return box;
}

// Chooses what to show at the top of a project page.
function preview(project) {
  if (project.gif !== undefined) return animation(project);
  if (project.app) return streamlitApp(project);
  if (project.powerbi !== undefined) return report(project);
  return picture(project.image);
}

function tagList(project) {
  const list = el("ul", "tags");
  project.tags.forEach((tag) => list.append(el("li", "", tag)));
  return list;
}

function card(project) {
  const article = el("article", "card");
  const body = el("div", "card-body");
  const heading = el("h3");
  const link = el("a", "", project.title);
  link.href = `project.html?id=${encodeURIComponent(project.id)}`;
  heading.append(link);
  body.append(heading, el("p", "summary", project.summary), tagList(project));
  const footer = el("div", "card-footer");
  footer.append(el("span", "", project.category), el("span", "", project.date));
  article.append(picture(project.image), body, footer);
  return article;
}

function showHome() {
  document.title = `${profile.name} | Portfolio`;
  document.querySelector(".intro").textContent = profile.intro;
  const tabs = document.querySelector(".tabs");
  const list = document.querySelector(".project-list");
  const used = categories.filter((c) => projects.some((p) => p.category === c));

  function select(category) {
    tabs.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.textContent === category));
    });
    const shown = category === "All projects" ? used : [category];
    list.replaceChildren(...shown.map((name) => {
      const section = el("section");
      const grid = el("div", "grid");
      grid.append(...projects.filter((p) => p.category === name).map(card));
      section.append(el("h2", "section-title", name), grid);
      return section;
    }));
  }

  ["All projects", ...used].forEach((category) => {
    const button = el("button", "", category);
    button.type = "button";
    button.onclick = () => select(category);
    tabs.append(button);
  });
  select("All projects");
}

function showProject(main) {
  const id = new URLSearchParams(location.search).get("id");
  const project = projects.find((p) => p.id === id);
  const back = el("a", "back", "Back to all projects");
  back.href = "index.html";
  main.append(back);
  if (!project) {
    main.append(el("h1", "", "Project not found"), el("p", "", "This link may be out of date. Choose a project from the full list."));
    return;
  }
  document.title = `${project.title} | ${profile.name}`;
  main.append(el("h1", "", project.title), el("p", "meta", `${project.category}, ${project.date}`), tagList(project), preview(project));
  project.details.forEach((text) => main.append(el("p", "", text)));
  if (project.link) {
    const link = el("a", "button", "Open project");
    link.href = project.link;
    main.append(link);
  }
}

document.querySelector(".site-name").textContent = profile.name;
[
  ["Email", profile.email && `mailto:${profile.email}`],
  ["LinkedIn", profile.linkedin],
  ["GitHub", profile.github],
].forEach(([label, href]) => {
  if (!href) return;
  const link = el("a", "", label);
  link.href = href;
  document.querySelector(".contact").append(link);
});

const projectPage = document.querySelector("main.project");
if (projectPage) showProject(projectPage);
else showHome();
