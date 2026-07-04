function initGlobe() {
  const canvas = document.getElementById("globe-canvas");
  if (!canvas || document.body.classList.contains("recruiter-mode")) return;

  const ctx = canvas.getContext("2d");
  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;

  const routes = [
    { a: 0.18, b: 0.62, color: "#06B6D4" },
    { a: 0.72, b: 0.26, color: "#3B82F6" },
    { a: 0.4, b: 0.78, color: "#22C55E" }
  ];

  function resize() {
    const size = canvas.clientWidth || 520;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function pointOnSphere(angle, radius, center, tilt = 0) {
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle + tilt) * radius * 0.42
    };
  }

  function draw() {
    const size = canvas.clientWidth || 520;
    const center = size / 2;
    const radius = size * 0.34;
    ctx.clearRect(0, 0, size, size);

    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let i = -3; i <= 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(center, center, radius, Math.max(10, radius * (0.16 + Math.abs(i) * 0.12)), 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
      ctx.stroke();
    }

    for (let i = 0; i < 8; i += 1) {
      ctx.beginPath();
      ctx.ellipse(center, center, radius, radius * 0.42, (Math.PI / 8) * i + frame * 0.002, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
      ctx.stroke();
    }

    routes.forEach((route, index) => {
      const drift = frame * 0.006 + index;
      const start = pointOnSphere(route.a * Math.PI * 2 + drift, radius, center, 0.8);
      const end = pointOnSphere(route.b * Math.PI * 2 + drift, radius, center, -0.4);
      const controlY = center - radius * (0.55 + index * 0.08);

      ctx.beginPath();
      ctx.moveTo(start.x, center + start.y - center);
      ctx.quadraticCurveTo(center, controlY, end.x, center + end.y - center);
      ctx.strokeStyle = route.color;
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      [start, end].forEach((point) => {
        ctx.beginPath();
        ctx.arc(point.x, center + point.y - center, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = route.color;
        ctx.fill();
      });
    });

    ctx.beginPath();
    ctx.arc(center, center, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();

    frame += 1;
    if (!motionReduced && !document.body.classList.contains("recruiter-mode")) {
      requestAnimationFrame(draw);
    }
  }

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
}

document.addEventListener("DOMContentLoaded", initGlobe);
