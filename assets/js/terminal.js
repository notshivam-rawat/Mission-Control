function initTerminal() {
  const terminal = document.querySelector("[data-terminal]");
  const output = document.querySelector("[data-terminal-output]");
  const form = document.querySelector("[data-terminal-form]");
  const input = document.querySelector("[data-terminal-input]");
  if (!terminal || !output || !form || !input) return;

  const data = window.MissionData;
  const history = [];
  let historyIndex = -1;

  const commands = {
    help: () => "Available commands:\nhelp, whoami, projects, skills, resume, contact, history, coffee, motivate, sudo hire shivam, clear, exit",
    whoami: () => `${data.profile.name}\n${data.profile.title}\n${data.profile.location}\nMission: Build infrastructure that is reliable, scalable and simple.`,
    projects: () => data.projects.map((project) => `${project.id} | ${project.status.padEnd(8)} | ${project.title}`).join("\n"),
    skills: () => data.services.map((service) => `${service.name} - ${service.category}`).join("\n"),
    resume: () => {
      window.location.href = data.profile.resume;
      return `Opening deployment profile: ${data.profile.resume}`;
    },
    contact: () => `Email: ${data.profile.email}\nAcademic: ${data.profile.academicEmail}\nPhone: ${data.profile.phone}\nGitHub: ${data.profile.github}\nLinkedIn: ${data.profile.linkedin}`,
    history: () => history.length ? history.map((item, index) => `${index + 1}  ${item}`).join("\n") : "No commands executed yet.",
    coffee: () => "Coffee request acknowledged. Current caffeine budget: operational.",
    motivate: () => "Build the lab. Break the lab. Document the fix. Repeat until the infrastructure makes sense.",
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

    print(`$ ${command}`);
    history.push(command);
    historyIndex = history.length;

    const handler = commands[command.toLowerCase()];
    print(handler ? handler() : `Command not found: ${command}\nType "help" for available mission commands.`);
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
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const typed = input.value.toLowerCase();
      const match = Object.keys(commands).find((command) => command.startsWith(typed));
      if (match) input.value = match;
    }
  });

  terminal.addEventListener("click", () => input.focus());

  print("Mission terminal online. Type \"help\" to list commands.");
}

document.addEventListener("DOMContentLoaded", initTerminal);
