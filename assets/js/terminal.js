function initTerminal() {
  const terminal = document.querySelector("[data-terminal]");
  const output = document.querySelector("[data-terminal-output]");
  const form = document.querySelector("[data-terminal-form]");
  const input = document.querySelector("[data-terminal-input]");
  if (!terminal || !output || !form || !input) return;

  const data = window.MissionData;
  const history = [];
  let historyIndex = -1;

  const commandNames = [
    "help",
    "whoami",
    "about",
    "projects",
    "skills",
    "experience",
    "education",
    "certifications",
    "resume",
    "contact",
    "github",
    "linkedin",
    "coffee",
    "motivate",
    "history",
    "deploy",
    "clear",
    "exit",
    "sudo hire shivam"
  ];

  const commands = {
    help: () => `Available commands:\n${commandNames.join("  ")}\n\nTips: use ArrowUp/ArrowDown for history and Tab for autocomplete.`,
    whoami: () => `${data.profile.name}\n${data.profile.subtitle}\n${data.profile.location}\nMission: Build infrastructure that is reliable, scalable and simple.`,
    about: () => "Cloud Computing & DevOps undergraduate focused on AWS, Linux, virtualization, infrastructure automation, cloud networking and scalable systems.",
    projects: () => data.projects.map((project) => `${project.id} | ${project.status.padEnd(8)} | ${project.title}`).join("\n"),
    skills: () => data.services.map((service) => `${service.name.padEnd(34)} ${service.status}`).join("\n"),
    experience: () => "Decode Labs - Cloud Computing (AWS/Azure) Intern, July 2026 - August 2026\nGLOUD CLUB - Technical Team Member, workshops and technical event coordination.",
    education: () => `${data.profile.degree}\n${data.profile.specialization}\n${data.profile.university}\nDuration: ${data.profile.duration}`,
    certifications: () => data.certificates.map((certificate) => `${certificate.status.padEnd(9)} | ${certificate.title} - ${certificate.issuer}${certificate.expected ? ` (${certificate.expected})` : ""}`).join("\n"),
    resume: () => {
      window.location.href = data.profile.resume;
      return `Opening deployment profile: ${data.profile.resume}`;
    },
    contact: () => `Email: ${data.profile.email}\nAcademic: ${data.profile.academicEmail}\nPhone: ${data.profile.phone}\nGitHub: ${data.profile.github}\nLinkedIn: ${data.profile.linkedin}`,
    github: () => {
      window.open(data.profile.github, "_blank", "noopener,noreferrer");
      return `Opening GitHub: ${data.profile.github}`;
    },
    linkedin: () => {
      window.open(data.profile.linkedin, "_blank", "noopener,noreferrer");
      return `Opening LinkedIn: ${data.profile.linkedin}`;
    },
    history: () => history.length ? history.map((item, index) => `${index + 1}  ${item}`).join("\n") : "No commands executed yet.",
    coffee: () => "Coffee request acknowledged. Current caffeine budget: operational.",
    motivate: () => "Build the lab. Break the lab. Document the fix. Repeat until the infrastructure makes sense.",
    deploy: () => "Deployment simulation queued.\nPlan: validate network -> provision compute -> attach storage -> verify health -> document rollback.",
    "sudo hire shivam": () => "Permission granted.\nReason: cloud infrastructure focus, verified learning path and hands-on IaaS/AWS deployment experience.",
    clear: () => {
      output.innerHTML = "";
      return "";
    },
    exit: () => "Connection terminated.\nMission Complete.\nStatus: Operational"
  };

  function print(text, className = "") {
    if (!text) return;
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function runCommand(rawCommand) {
    const command = rawCommand.trim().replace(/\s+/g, " ");
    if (!command) return;

    print(`shivam@mission-control:~$ ${command}`, "terminal__command");
    history.push(command);
    historyIndex = history.length;

    const handler = commands[command.toLowerCase()];
    print(handler ? handler() : `Command not found: ${command}\nType "help" to list commands.`);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || "";
      input.setSelectionRange(input.value.length, input.value.length);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
      input.setSelectionRange(input.value.length, input.value.length);
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const typed = input.value.toLowerCase();
      const match = commandNames.find((command) => command.startsWith(typed));
      if (match) input.value = match;
    }
  });

  terminal.addEventListener("click", () => input.focus());

  print('Mission Terminal Online.\nType "help" to list commands.');
}

document.addEventListener("DOMContentLoaded", initTerminal);
