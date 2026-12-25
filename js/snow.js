(() => {
  const canvas = document.getElementById('snow');
  const context = canvas && canvas.getContext('2d');
  if (!context) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, flakes = [], frame = 0, last = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(100, Math.round(width * height / 14000));
    flakes = Array.from({ length: count }, () => {
      const radius = 0.8 + Math.random() * 2.2;
      return {
        x: Math.random() * width, y: Math.random() * height,
        radius, speed: 12 + radius * 13,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.5
      };
    });
  }

  function draw(time) {
    const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
    last = time;
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      flake.y += flake.speed * dt;
      flake.phase += dt * 1.4;
      flake.x += Math.sin(flake.phase) * 12 * dt;
      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
      if (flake.x < -4) flake.x = width + 4;
      if (flake.x > width + 4) flake.x = -4;
      context.beginPath();
      context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!motion.matches && !document.hidden) {
      frame = requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, width, height);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', updatePlayback);
  motion.addEventListener('change', updatePlayback);
  updatePlayback();
})();
