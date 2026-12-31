// Builds both pages from the content in projects.js and websites.js.

// The Web section comes last. Its cards open the website instead of a project page.
categories.push("Web");
projects.push(...websites.map((site) => ({ ...site, category: "Web" })));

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

const SQL_PARTS = new RegExp([
  "(--[^\\n]*|/\\*[\\s\\S]*?\\*/)", // comments
  "('[^']*')", // text values
  "\\b(SELECT|TOP|DISTINCT|FROM|WHERE|WITH|AS|LEFT|RIGHT|INNER|FULL|JOIN|ON|GROUP|ORDER|PARTITION|BY|HAVING|OVER|CASE|WHEN|THEN|ELSE|END|AND|OR|NOT|NULL|IS|IN|BETWEEN|LIKE|DESC|ASC|UNION|ALL|CREATE|VIEW|USE|GO|IF|EXISTS|BEGIN|ALTER|DROP|TRUNCATE|DATABASE|SCHEMA|TABLE|BULK|INSERT|SET)\\b",
].join("|"), "gi");

// Colours the comments, text values and keywords in a SQL query.
function highlightSql(sql) {
  const code = el("code");
  let position = 0;
  for (const match of sql.matchAll(SQL_PARTS)) {
    code.append(sql.slice(position, match.index));
    const type = match[1] ? "sql-comment" : match[2] ? "sql-text" : "sql-keyword";
    code.append(el("span", type, match[0]));
    position = match.index + match[0].length;
  }
  code.append(sql.slice(position));
  return code;
}

function sqlCode(sql) {
  const box = el("div", "sql");
  const button = el("button", "", "Copy SQL");
  button.type = "button";
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(sql);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Couldn't copy";
    }
    setTimeout(() => { button.textContent = "Copy SQL"; }, 2000);
  };
  const pre = el("pre");
  pre.tabIndex = 0;
  pre.setAttribute("aria-label", "SQL query");
  pre.append(highlightSql(sql));
  box.append(button, pre);
  return box;
}

// Finds the newest version (commit) of a GitHub repository, asking only once per page.
// If GitHub can't answer, the branch name is used, which may show a copy up to a few days old.
const latestVersions = {};
function latestVersion(repository, branch) {
  const key = `${repository}/${branch}`;
  latestVersions[key] ??= fetch(`https://api.github.com/repos/${repository}/commits/${branch}`, {
    headers: { Accept: "application/vnd.github.sha" },
    cache: "no-cache",
  })
    .then((response) => (response.ok ? response.text() : branch))
    .catch(() => branch);
  return latestVersions[key];
}

// Loads a .sql file from GitHub through jsDelivr, because some networks block GitHub's own
// file address.
function sqlScript(address) {
  const message = el("p", "", "Loading the code from GitHub");
  const [owner, name, , branch, ...path] = address.replace("https://github.com/", "").split("/");
  const repository = `${owner}/${name}`;
  latestVersion(repository, branch)
    .then((version) => fetch(`https://cdn.jsdelivr.net/gh/${repository}@${version}/${path.join("/")}`))
    .then((response) => {
      if (!response.ok) throw new Error(response.status);
      return response.text();
    })
    .then((sql) => message.replaceWith(sqlCode(sql.trim())))
    .catch(() => { message.textContent = "The code couldn't be loaded here. Use the link above to see it on GitHub."; });
  return message;
}

// One step of a SQL project: description, script, then a screenshot of the output.
function sqlStep(step, index) {
  const section = el("section", "sql-step");
  section.id = `step-${index + 1}`;
  section.append(el("h2", "", step.title), el("p", "", step.description));
  if (step.script) {
    const link = el("a", "", decodeURIComponent(step.script.split("/").pop()));
    link.href = step.script;
    section.append(link, sqlScript(step.script));
  } else {
    const box = el("div", "picture output");
    const placeholder = el("div", "placeholder");
    placeholder.append(el("strong", "", "SQL script placeholder"), el("span", "", "Paste the GitHub link into the script line for this step in projects.js"));
    box.append(placeholder);
    section.append(box);
  }
  section.append(el("h3", "", "Output"));
  [].concat(step.output).forEach((file) => {
    const output = picture(file, "Output screenshot");
    output.classList.add("output");
    output.querySelector("img").alt = `Query output for ${step.title}`;
    section.append(output);
  });
  return section;
}

function sqlSteps(steps) {
  const box = el("div");
  const contents = el("nav", "contents");
  contents.setAttribute("aria-label", "Steps in this project");
  const list = el("ul");
  steps.forEach((step, index) => {
    const item = el("li");
    const link = el("a", "", step.title);
    link.href = `#step-${index + 1}`;
    item.append(link);
    list.append(item);
  });
  contents.append(list);
  box.append(contents, ...steps.map(sqlStep));
  return box;
}

// Chooses what to show at the top of a project page.
function preview(project) {
  if (project.sqlSteps) return "";
  if (project.gif !== undefined) return animation(project);
  if (project.app) return streamlitApp(project);
  if (project.powerbi !== undefined) return report(project);
  const box = picture(project.image);
  box.classList.add("gif"); // shows the whole picture, without cropping it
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
  const heading = el("h3");
  const link = el("a", "", project.title);
  if (project.website) {
    link.href = project.website;
    link.target = "_blank";
    link.rel = "noopener";
  } else if (project.id) {
    link.href = `project.html?id=${encodeURIComponent(project.id)}`;
  }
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
  const project = projects.find((p) => p.id && p.id === id);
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
    const link = el("a", "button", project.linkText || "Open project");
    link.href = project.link;
    main.append(link);
  }
  if (project.sqlSteps) {
    document.body.classList.add("sql-page");
    main.append(sqlSteps(project.sqlSteps));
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
