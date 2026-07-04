function setRecruiterMode(enabled) {
  const panel = document.getElementById("recruiter-panel");
  document.body.classList.toggle("recruiter-mode", enabled);
  if (panel) panel.hidden = !enabled;

  if (enabled) {
    panel?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function initRecruiterMode() {
  const activate = () => setRecruiterMode(true);

  document.querySelector("[data-recruiter-link]")?.addEventListener("click", (event) => {
    event.preventDefault();
    history.replaceState(null, "", "#recruiter");
    activate();
  });

  if (window.location.hash === "#recruiter") {
    window.setTimeout(activate, 100);
  }

  document.addEventListener("keydown", (event) => {
    if (event.altKey && event.key.toLowerCase() === "r") {
      event.preventDefault();
      setRecruiterMode(!document.body.classList.contains("recruiter-mode"));
    }
  });
}

document.addEventListener("DOMContentLoaded", initRecruiterMode);
