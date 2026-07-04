const iconPath = (name) => `assets/icons/${name}.svg`;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderMetrics() {
  const target = document.getElementById("mission-metrics");
  if (!target) return;

  window.MissionData.metrics.forEach((metric) => {
    const card = createElement("article", "metric-card");
    card.innerHTML = `<span>${metric.label}</span><strong>${metric.value}</strong><p>${metric.detail}</p>`;
    target.append(card);
  });
}

function renderServices() {
  const target = document.getElementById("service-grid");
  if (!target) return;

  window.MissionData.services.forEach((service) => {
    const card = createElement("article", "service-card");
    card.innerHTML = `
      <div>
        <img src="${iconPath(service.icon)}" alt="" width="32" height="32" loading="lazy">
        <h3>${service.name}</h3>
        <p>${service.detail}</p>
      </div>
      <span class="chip">${service.category}</span>
    `;
    target.append(card);
  });
}

function renderDeployments() {
  const target = document.getElementById("deployment-grid");
  if (!target) return;

  window.MissionData.projects.forEach((project) => {
    const card = createElement("article", "deployment-card");
    const chips = project.tech.map((item) => `<span class="chip">${item}</span>`).join("");
    const actions = [
      project.github ? `<a class="text-link" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>` : "",
      project.demo ? `<a class="text-link" href="${project.demo}" target="_blank" rel="noopener noreferrer">Demo</a>` : ""
    ].filter(Boolean).join(" ");

    card.innerHTML = `
      <div class="deployment-card__top">
        <div>
          <small>${project.id}</small>
          <h3>${project.title}</h3>
        </div>
        <span class="status">${project.status}</span>
      </div>
      <p>${project.description}</p>
      <div class="chip-row">${chips}</div>
      <details>
        <summary>Deployment notes</summary>
        <p>${project.detail}</p>
        ${actions ? `<p>${actions}</p>` : "<p>Repository link will be attached after publication review.</p>"}
      </details>
    `;
    target.append(card);
  });
}

function renderTimeline() {
  const target = document.getElementById("timeline-list");
  if (!target) return;

  window.MissionData.timeline.forEach((item) => {
    const entry = createElement("li");
    entry.innerHTML = `<h3>${item.title}</h3><p>${item.detail}</p>`;
    target.append(entry);
  });
}

function renderCredentials() {
  const target = document.getElementById("credential-grid");
  if (!target) return;

  window.MissionData.certificates.forEach((certificate) => {
    const card = createElement("article", "credential-card");
    card.innerHTML = `
      <img src="${iconPath("certificate")}" alt="" width="32" height="32" loading="lazy">
      <span>${certificate.issuer}</span>
      <h3>${certificate.title}</h3>
      <p>Verified credential route available.</p>
      <div class="credential-actions">
        <a class="button button--ghost" href="${certificate.url}" target="_blank" rel="noopener noreferrer" aria-label="View ${certificate.title} certificate">View</a>
        <a class="button button--primary" href="${certificate.url}" target="_blank" rel="noopener noreferrer" aria-label="Verify ${certificate.title} certificate">Verify</a>
      </div>
    `;
    target.append(card);
  });
}

function renderCommunication() {
  const target = document.getElementById("communication-grid");
  if (!target) return;

  window.MissionData.contacts.forEach((contact) => {
    const card = createElement("a", "comms-card");
    card.href = contact.url;
    if (!contact.url.startsWith("mailto:") && !contact.url.endsWith(".pdf")) {
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    if (contact.url.endsWith(".pdf")) card.setAttribute("download", "");
    card.innerHTML = `
      <img src="${iconPath(contact.icon)}" alt="" width="32" height="32" loading="lazy">
      <h3>${contact.label}</h3>
      <p>${contact.detail}</p>
    `;
    target.append(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderMetrics();
  renderServices();
  renderDeployments();
  renderTimeline();
  renderCredentials();
  renderCommunication();
});
