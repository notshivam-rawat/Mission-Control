function initGlobe() {
  const canvas = document.getElementById("globe-canvas");
  if (!canvas || document.body.classList.contains("recruiter-mode")) return;

  const ctx = canvas.getContext("2d");
  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let animationId = 0;

  const nodes = [
    { x: 0.5, y: 0.18, type: "cloud", label: "AWS" },
    { x: 0.72, y: 0.33, type: "server", label: "EC2" },
    { x: 0.68, y: 0.68, type: "cloud", label: "OCI" },
    { x: 0.34, y: 0.72, type: "server", label: "IaaS" },
    { x: 0.24, y: 0.4, type: "server", label: "KVM" },
    { x: 0.5, y: 0.5, type: "core", label: "SR" }
  ];

  const routes = [
    [0, 1],
    [1, 5],
    [5, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [4, 5],
    [0, 5]
  ];

  function resize() {
    const size = canvas.clientWidth || 520;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function nodePoint(node, size) {
    const center = size / 2;
    const orbit = Math.sin(frame * 0.003 + node.x * 8) * size * 0.01;
    return {
      x: center + (node.x - 0.5) * size * 0.72 + orbit,
      y: center + (node.y - 0.5) * size * 0.72 - orbit
    };
  }

  function drawNode(point, node) {
    const radius = node.type === "core" ? 8 : 5;
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = node.type === "core" ? "#F8FAFC" : node.type === "cloud" ? "#06B6D4" : "#3B82F6";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.font = "600 10px JetBrains Mono, monospace";
    ctx.fillStyle = "rgba(248, 250, 252, 0.72)";
    ctx.textAlign = "center";
    ctx.fillText(node.label, point.x, point.y + 22);
  }

  function drawPacket(start, end, offset) {
    const progress = (frame * 0.004 + offset) % 1;
    const x = start.x + (end.x - start.x) * progress;
    const y = start.y + (end.y - start.y) * progress;
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = "#22C55E";
    ctx.fill();
  }

  function draw() {
    const size = canvas.clientWidth || 520;
    const center = size / 2;
    const radius = size * 0.42;
    const points = nodes.map((node) => nodePoint(node, size));
    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.translate(center, center);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.15)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i += 1) {
      ctx.beginPath();
      ctx.arc(0, 0, (radius / 3) * i, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 12; i += 1) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(0, -radius);
      ctx.lineTo(0, radius);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.06)";
      ctx.stroke();
    }

    const sweep = frame * 0.006;
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, "rgba(6, 182, 212, 0.18)");
    gradient.addColorStop(0.55, "rgba(6, 182, 212, 0.04)");
    gradient.addColorStop(1, "rgba(6, 182, 212, 0)");
    ctx.rotate(sweep);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, -0.08, 0.42);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();

    routes.forEach(([from, to], index) => {
      const start = points[from];
      const end = points[to];
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.quadraticCurveTo(center, center, end.x, end.y);
      ctx.strokeStyle = index % 2 ? "rgba(59, 130, 246, 0.36)" : "rgba(6, 182, 212, 0.36)";
      ctx.lineWidth = 1.15;
      ctx.stroke();
      drawPacket(start, end, index / routes.length);
    });

    points.forEach((point, index) => drawNode(point, nodes[index]));

    frame += 1;
    if (!motionReduced && !document.body.classList.contains("recruiter-mode")) {
      animationId = requestAnimationFrame(draw);
    }
  }

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("hashchange", () => {
    if (document.body.classList.contains("recruiter-mode")) cancelAnimationFrame(animationId);
  });
}

document.addEventListener("DOMContentLoaded", initGlobe);
