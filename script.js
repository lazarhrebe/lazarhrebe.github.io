const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

async function loadProjects() {
  const response = await fetch("projects.json");
  if (!response.ok) throw new Error("Could not load projects.json");
  const data = await response.json();
  return data.projects;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

function renderProjectCards(projects) {
  const list = document.getElementById("project-list");
  if (!list) return;

  list.replaceChildren();
  projects.forEach((project) => {
    const link = createElement("a", "project-row");
    link.href = `project.html?id=${encodeURIComponent(project.id)}`;

    const content = createElement("div", "project-content");
    content.append(
      createElement("h3", "", project.title),
      createElement("p", "", project.cardDescription)
    );

    link.append(content);
    list.append(link);
  });

  const count = document.getElementById("project-count");
  if (count) count.textContent = `${projects.length} projects`;
}

function createExternalLink(project) {
  if (!project.url) return null;

  const link = createElement("a", "project-external-link");
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "2");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.setAttribute("width", "15");
  icon.setAttribute("height", "15");
  icon.setAttribute("aria-hidden", "true");

  const first = document.createElementNS("http://www.w3.org/2000/svg", "path");
  first.setAttribute("d", "M15 3h6v6");
  const second = document.createElementNS("http://www.w3.org/2000/svg", "path");
  second.setAttribute("d", "M10 14 21 3");
  const third = document.createElementNS("http://www.w3.org/2000/svg", "path");
  third.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6");
  icon.append(first, second, third);

  link.append(icon, createElement("span", "", project.externalLinkLabel || "View project"));
  return link;
}

function renderMedia(project) {
  const section = createElement("section", "detail-section");
  section.append(createElement("h2", "", "Gameplay & visuals"));

  const grid = createElement("div", "media-grid");
  const video = project.media?.video;

  if (video) {
    const videoElement = document.createElement("video");
    videoElement.className = "media media-wide";
    videoElement.controls = true;
    videoElement.src = video;
    grid.append(videoElement);
  } else {
    const placeholder = createElement("div", "media media-wide");
    placeholder.append(
      createElement("div", "play", "▶"),
      createElement("span", "", "GAMEPLAY VIDEO PLACEHOLDER")
    );
    grid.append(placeholder);
  }

  const screenshots = project.media?.screenshots || [null, null];
  screenshots.forEach((src, index) => {
    if (src) {
      const image = document.createElement("img");
      image.className = "media";
      image.src = src;
      image.alt = `${project.title} screenshot ${index + 1}`;
      grid.append(image);
    } else {
      const placeholder = createElement("div", "media");
      placeholder.append(createElement("span", "", `SCREENSHOT ${String(index + 1).padStart(2, "0")}`));
      grid.append(placeholder);
    }
  });

  section.append(grid);
  if (project.media?.note) section.append(createElement("p", "media-note", project.media.note));
  return section;
}

function renderContributions(project) {
  const section = createElement("section", "detail-section contributions-section");
  section.append(
    createElement("h2", "", "My Contributions"),
    createElement("p", "contributions-intro", project.contributionsIntro)
  );

  const grid = createElement("div", "contribution-grid");
  project.contributions.forEach((contribution) => {
    const item = document.createElement("div");
    item.append(
      createElement("h3", "", contribution.title),
      createElement("p", "", contribution.description)
    );
    grid.append(item);
  });

  section.append(grid);
  return section;
}

function renderProjectPage(projects) {
  const page = document.getElementById("project-page");
  if (!page) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === id);

  if (!project) {
    document.title = "Project not found — lazarhrebe";
    page.replaceChildren(
      createElement("a", "back-link", "← All projects"),
      createElement("h1", "", "Project not found"),
      createElement("p", "body-copy", "This project doesn't exist or the link is invalid.")
    );
    page.querySelector("a").href = "index.html#work";
    return;
  }

  document.title = `${project.title} — lazarhrebe`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", project.description);

  const back = createElement("a", "back-link", "← All projects");
  back.href = "index.html#work";

  const intro = createElement("section", "project-intro");
  intro.append(
    createElement("h1", "", project.title),
    createElement("p", "intro-copy", project.description)
  );
  const externalLink = createExternalLink(project);
  if (externalLink) intro.append(externalLink);

  const end = createElement("section", "project-end");
  if (project.nextProjectId) {
    const next = projects.find((item) => item.id === project.nextProjectId);
    if (next) {
      end.append(createElement("p", "eyebrow", "Next project"));
      const card = createElement("a", "project-row next-project-card");
      card.href = `project.html?id=${encodeURIComponent(next.id)}`;
      const content = createElement("div", "project-content");
      content.append(
        createElement("h3", "", next.title),
        createElement("p", "", next.cardDescription)
      );
      card.append(content);
      end.append(card);
    }
  } else {
    end.append(createElement("p", "eyebrow", "Back to work"));
    const card = createElement("a", "project-row next-project-card");
    card.href = "index.html#work";
    const content = createElement("div", "project-content");
    content.append(
      createElement("h3", "", "Selected work"),
      createElement("p", "", "Return to the full selection of projects and experiences.")
    );
    card.append(content);
    end.append(card);
  }

  page.replaceChildren(back, intro, renderMedia(project), renderContributions(project), end);
}

loadProjects()
  .then((projects) => {
    renderProjectCards(projects);
    renderProjectPage(projects);
  })
  .catch((error) => {
    console.error(error);
    const list = document.getElementById("project-list");
    if (list) list.textContent = "Projects couldn't be loaded. Please refresh the page.";
    const page = document.getElementById("project-page");
    if (page) page.textContent = "This project couldn't be loaded. Please refresh the page.";
  });
