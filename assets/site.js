(() => {
  const resume = window.RESUME_DATA;
  const revealItems = document.querySelectorAll("[data-reveal]");
  let observer = null;
  if (revealItems.length) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  const projects = window.PORTFOLIO_PROJECTS || [];
  const grids = document.querySelectorAll("[data-project-grid]");

  if (resume) {
    const textTargets = document.querySelectorAll("[data-text]");
    textTargets.forEach((el) => {
      const value = resume.text?.[el.dataset.text];
      if (value) {
        el.textContent = value;
      }
    });

    const listTargets = document.querySelectorAll("[data-list]");
    listTargets.forEach((el) => {
      const items = resume.lists?.[el.dataset.list];
      if (!items) return;
      el.innerHTML = "";
      items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        el.append(li);
      });
    });

    const tagTargets = document.querySelectorAll("[data-tags]");
    tagTargets.forEach((el) => {
      const items = resume.tags?.[el.dataset.tags];
      if (!items) return;
      el.innerHTML = "";
      items.forEach((item) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item;
        el.append(tag);
      });
    });

    const timelineTargets = document.querySelectorAll("[data-timeline]");
    timelineTargets.forEach((el) => {
      const items = resume.lists?.[el.dataset.timeline];
      if (!items) return;
      el.innerHTML = "";
      items.forEach((item) => {
        const entry = document.createElement("div");
        entry.className = "timeline-item";
        entry.textContent = item;
        el.append(entry);
      });
    });

    const mailTargets = document.querySelectorAll("[data-mailto]");
    if (resume.text?.email && mailTargets.length) {
      mailTargets.forEach((el) => {
        el.href = `mailto:${resume.text.email}`;
      });
    }
  }

  const isPortfolioPage = document.body?.dataset?.page === "portfolio";

  const buildCard = (project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.reveal = "";
    card.style.setProperty("--delay", `${0.08 + index * 0.06}s`);
    if (observer) {
      observer.observe(card);
    }

    const media = document.createElement("div");
    media.className = "project-media";
    media.textContent = "Preview";
    media.setAttribute("role", "img");
    media.setAttribute("aria-label", project.title);
    if (project.image) {
      media.style.setProperty("--media-image", `url('${project.image}')`);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const metaItems = [];
    if (!isPortfolioPage && project.role) {
      metaItems.push(project.role);
    }
    if (project.stack) {
      metaItems.push(project.stack);
    }

    const title = document.createElement("h3");
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.textContent = project.summary;

    let meta = null;
    if (metaItems.length) {
      meta = document.createElement("div");
      meta.className = "project-meta";
      meta.innerHTML = metaItems.map((item) => `<span>${item}</span>`).join("");
    }

    const actions = document.createElement("div");
    actions.className = "project-actions";
    const actionText = document.createElement("span");
    if (project.link) {
      const link = document.createElement("a");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View Project";
      actions.append(link);
    } else {
      actionText.textContent = "Coming Soon";
      actions.append(actionText);
    }

    if (project.badge) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = project.badge;
      body.append(badge);
    }

    if (meta) {
      body.append(meta);
    }
    body.append(title, summary, actions);
    card.append(media, body);
    return card;
  };

  grids.forEach((grid) => {
    const limit = Number(grid.dataset.limit) || projects.length;
    const list = projects.slice(0, limit);
    const fragment = document.createDocumentFragment();
    list.forEach((project, index) => fragment.append(buildCard(project, index)));
    grid.append(fragment);
  });
})();
