const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

if (window.location.pathname.endsWith("/index.html")) {
  window.history.replaceState(null, "", `/${window.location.hash}`);
}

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

function createProjectCard(href, title, description, className = "") {
  const card = createElement("a", `project-row ${className}`.trim());
  card.href = href;
  const content = createElement("div", "project-content");
  content.append(createElement("h3", "", title), createElement("p", "", description));
  card.append(content);
  return card;
}

// Local preview servers need the .html; GitHub Pages doesn't
const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const projectUrl = (project) => `/${isLocal ? "project.html" : "project"}?id=${encodeURIComponent(project.id)}`;

function renderProjectCards(projects) {
  const list = document.getElementById("project-list");
  if (!list) return;

  list.replaceChildren();
  projects.forEach((project) => {
    const link = createProjectCard(projectUrl(project), project.title, project.description, "with-thumb");

    const cover = project.media?.screenshots?.find(Boolean);
    const thumb = createElement(cover ? "img" : "div", "thumb");
    if (cover) {
      thumb.src = cover;
      thumb.alt = "";
    }

    link.prepend(thumb);
    list.append(link);
  });

  const count = document.getElementById("project-count");
  if (count) count.textContent = `${projects.length} projects`;
}

function createExternalLink(project) {
  if (!project.link?.url) return null;

  const link = createElement("a", "social-button project-external-link");
  link.href = project.link.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  link.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
  link.append(createElement("span", "", project.link.label || "View project"));
  return link;
}

function getYouTubeId(url) {
  const { hostname, pathname, searchParams } = new URL(url, window.location.href);
  const host = hostname.replace(/^(www|m)\./, "");

  if (host === "youtu.be") return pathname.split("/")[1] || null;
  if (host !== "youtube.com") return null;

  return searchParams.get("v") || pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] || null;
}

function createVideo(project) {
  const url = project.media.video;
  const youtubeId = getYouTubeId(url);

  if (youtubeId) {
    const frame = document.createElement("iframe");
    frame.className = "media media-wide";
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`;
    frame.title = `${project.title} video`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    return frame;
  }

  const video = document.createElement("video");
  video.className = "media media-wide";
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;
  video.src = url;
  return video;
}

function renderMedia(project) {
  const media = project.media || {};
  const screenshots = (media.screenshots || []).filter(Boolean);

  if (!media.video && screenshots.length === 0) return null;

  const section = createElement("section", "detail-section");
  section.append(createElement("h2", "", "Media"));

  const grid = createElement("div", "media-grid");

  if (media.video) grid.append(createVideo(project));

  screenshots.forEach((src, index) => {
    const link = createElement("a", "media-link");
    link.href = src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Open screenshot ${index + 1} in full size`);

    const image = document.createElement("img");
    image.className = "media";
    image.src = src;
    image.alt = `${project.title} screenshot ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";

    link.append(image);
    grid.append(link);
  });

  section.append(grid);

  if (media.note) {
    section.append(createElement("p", "media-note", media.note));
  }

  return section;
}

function renderSummary(project) {
  const section = createElement("section", "detail-section");
  section.append(createElement("h2", "", "What I built"), createElement("p", "summary-copy", project.summary));

  const list = createElement("dl", "work-list");
  (project.contributions || []).forEach((item) => {
    const row = createElement("div", "work-row");
    row.append(createElement("dt", "", item.title), createElement("dd", "", item.description));
    list.append(row);
  });
  section.append(list);

  if (project.challenge) {
    section.append(createElement("h2", "challenge-title", "The hardest part"), createElement("p", "summary-copy", project.challenge));
  }
  return section;
}

function renderProjectPage(projects) {
  const page = document.getElementById("project-page");
  if (!page) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === id);

  if (!project) {
    document.title = "Project not found - lazarhrebe";
    page.replaceChildren(
      createElement("a", "back-link", "← All projects"),
      createElement("h1", "", "Project not found"),
      createElement("p", "body-copy", "This project doesn't exist or the link is invalid."),
    );
    page.querySelector("a").href = "/#work";
    return;
  }

  window.history.replaceState(null, "", projectUrl(project));
  document.title = `${project.title} - lazarhrebe`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", project.description);

  const back = createElement("a", "back-link", "← All projects");
  back.href = "/#work";

  const intro = createElement("section", "project-intro");
  const heading = createElement("div", "title-row");
  heading.append(createElement("h1", "", project.title));
  intro.append(heading, createElement("p", "intro-copy", project.description));

  const externalLink = createExternalLink(project);
  if (externalLink) heading.append(externalLink);

  const end = createElement("section", "project-end");

  if (project.nextProjectId) {
    const next = projects.find((item) => item.id === project.nextProjectId);
    if (next) {
      end.append(createElement("p", "eyebrow", "Next project"));

      end.append(createProjectCard(projectUrl(next), next.title, next.description));
    }
  } else {
    end.append(createElement("p", "eyebrow", "Back to work"));

    end.append(createProjectCard("/#work", "Selected work", "Return to the full selection of projects and experiences."));
  }

  const mediaSection = renderMedia(project);

  page.replaceChildren(back, intro, ...(mediaSection ? [mediaSection] : []), renderSummary(project), end);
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

const copyButton = document.getElementById("copy-discord");
if (copyButton) {
  const label = copyButton.querySelector("span");
  const icon = copyButton.querySelector("svg");
  const { username } = copyButton.dataset;
  const original = { text: label.textContent, icon: icon.innerHTML };
  const copied = {
    text: "Username copied",
    icon: '<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let latest = 0;

  // Old content slides up and out, new content slides in from below
  const swap = async (state) => {
    const run = ++latest;
    const duration = reduceMotion.matches ? 0 : 160;
    const parts = [icon, label];

    const out = parts.map((el) =>
      el.animate({ opacity: [1, 0], transform: ["translateY(0)", "translateY(-8px)"] }, { duration, easing: "ease-in", fill: "forwards" }),
    );
    await Promise.all(out.map((a) => a.finished.catch(() => {})));
    if (run !== latest) return;

    label.textContent = state.text;
    icon.innerHTML = state.icon;
    out.forEach((a) => a.cancel());

    parts.forEach((el) =>
      el.animate(
        { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0)"] },
        { duration: duration * 1.4, easing: "cubic-bezier(.2, .8, .2, 1)" },
      ),
    );
  };

  copyButton.addEventListener("click", async () => {
    clearTimeout(timer);
    // Hold the resting width so the button never stretches or shrinks
    copyButton.style.minWidth = `${copyButton.offsetWidth}px`;
    try {
      await navigator.clipboard.writeText(username);
    } catch {
      return; // the username is already visible on the button
    }
    swap(copied);
    timer = setTimeout(() => swap(original), 1800);
  });
}
