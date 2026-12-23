// Builds both pages from the content in projects.js.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Shows the image, or a placeholder until the file exists in /images.
function picture(project) {
  const box = el("div", "picture");
  const img = el("img");
  img.alt = "";
  img.onerror = () => {
    const placeholder = el("div", "placeholder");
    placeholder.append(el("strong", "", "Image placeholder"), el("span", "", `images/${project.image}`));
    img.replaceWith(placeholder);
  };
  img.src = `images/${project.image}`;
  box.append(img);
  return box;
}

// Accepts a plain link or the full <iframe> embed code. Returns "" if there is no valid link.
function embedUrl(value) {
  const text = value.trim();
  const match = text.match(/\ssrc=["']([^"']+)["']/i);
  const address = (match ? match[1] : text).replaceAll("&amp;", "&");
  return /^https:\/\/\S+$/i.test(address) ? address : "";
}

// Shows the live Power BI report, or a placeholder until a link is added.
function report(project) {
  const box = el("div", "picture embed");
  const url = embedUrl(project.powerbi);
  if (url) {
    const frame = el("iframe");
    frame.title = `${project.title} (Power BI report)`;
    frame.allowFullscreen = true;
    frame.src = url;
    box.append(frame);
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

function tagList(project) {
  const list = el("ul", "tags");
  project.tags.forEach((tag) => list.append(el("li", "", tag)));
  return list;
}

function card(project) {
  const article = el("article", "card");
  const body = el("div", "card-body");
  const heading = el("h2");
  const link = el("a", "", project.title);
  link.href = `project.html?id=${encodeURIComponent(project.id)}`;
  heading.append(link);
  body.append(heading, el("p", "summary", project.summary), tagList(project));
  const footer = el("div", "card-footer");
  footer.append(el("span", "", project.category), el("span", "", project.date));
  article.append(picture(project), body, footer);
  return article;
}

function showHome() {
  document.title = `${profile.name} | Portfolio`;
  document.querySelector(".intro").textContent = profile.intro;
  const tabs = document.querySelector(".tabs");
  const grid = document.querySelector(".grid");

  function select(category) {
    tabs.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.textContent === category));
    });
    const matches = projects.filter((p) => category === "All projects" || p.category === category);
    grid.replaceChildren(...matches.map(card));
  }

  const used = categories.filter((c) => projects.some((p) => p.category === c));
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
  main.append(el("h1", "", project.title), el("p", "meta", `${project.category}, ${project.date}`), tagList(project), project.powerbi === undefined ? picture(project) : report(project));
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
