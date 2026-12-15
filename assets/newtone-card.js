(() => {
  const cover = document.querySelector('.newtone-cover');
  const canvas = cover?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = matchMedia('(hover: hover)');
  const width = 1000;
  const centerY = 360;
  const titleWidth = 736;
  const titleLeft = (width - titleWidth) / 2;
  const endX = titleLeft + titleWidth;
  const duration = 1780;
  const peak = (distance, scale) => Math.exp(-((distance / scale) ** 2));
  const clamp = value => Math.min(1, Math.max(0, value));

  const stencil = document.createElement('canvas');
  stencil.width = width;
  stencil.height = 250;
  const ink = stencil.getContext('2d', { willReadFrequently: true });
  if (!ink) return;
  ink.font = '800 186px system-ui, sans-serif';
  const metrics = ink.measureText('NewTone');
  const naturalWidth = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
  const letterCenter = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
  ink.save();
  ink.translate(titleLeft, stencil.height / 2 + letterCenter);
  ink.scale(titleWidth / naturalWidth, 1);
  ink.fillText('NewTone', metrics.actualBoundingBoxLeft, 0);
  ink.restore();
  const pixels = ink.getImageData(0, 0, width, stencil.height).data;

  let columns = [];
  let frame = 0;
  let startedAt = null;
  let hasPlayed = false;

  function readColumns(cssWidth) {
    const spacing = Math.max(3.3, 900 / cssWidth);
    const next = [];
    for (let x = titleLeft; x <= endX; x += spacing) {
      const strokes = [];
      let top = null;
      for (let y = 0; y <= stencil.height; y++) {
        const filled = y < stencil.height && pixels[(y * width + Math.round(x)) * 4 + 3] > 100;
        if (filled && top === null) top = y;
        if (!filled && top !== null) {
          strokes.push([top - stencil.height / 2, y - stencil.height / 2]);
          top = null;
        }
      }
      if (strokes.length) next.push({ x, strokes, spacing });
    }
    columns = next;
  }

  function paint(progress) {
    ctx.clearRect(0, 0, width, width * canvas.height / canvas.width);
    const head = -145 + 1320 * progress;
    const settled = progress >= 1;

    for (let x = 3; x <= width; x += 3) {
      const atTitle = x > titleLeft - 9 && x < endX + 9;
      const revealed = settled ? 1 : clamp((head - x + 14) / 100);
      const amplitude = (atTitle ? 1 - revealed : 1) * (
        2 + 23 * peak(x - 112, 77) + 16 * peak(x - 902, 69) +
        (settled ? 0 : 41 * peak(x - head, 71))
      );
      const phase = x * .193 - progress * 22;
      const shape = .78 * Math.sin(phase) + .22 * Math.sin(phase * 1.63);
      const y = centerY + amplitude * shape;
      if (x === 3) {
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = '#c2eaffaf';
    ctx.lineWidth = 2.7;
    ctx.stroke();

    ctx.fillStyle = '#f8fdff';
    ctx.beginPath();
    for (const { x, strokes, spacing } of columns) {
      const weight = settled ? 1 : clamp((head - x + 30) / 118);
      if (weight <= 0) continue;
      const spread = spacing * .55;
      const tremor = 2 * Math.sin(x * .12 - progress * 30) * (1 - weight) + .7 * Math.cos(x * .33);
      for (const [top, bottom] of strokes) {
        const high = centerY + top * weight + tremor;
        const low = centerY + bottom * weight + tremor;
        const middle = (high + low) / 2;
        ctx.moveTo(x, high);
        ctx.quadraticCurveTo(x + spread * 2, middle, x, low);
        ctx.quadraticCurveTo(x - spread * 2, middle, x, high);
      }
    }
    ctx.fill();

    if (!settled && head > 0 && head < width) {
      const aura = ctx.createRadialGradient(head, centerY, 0, head, centerY, 61);
      aura.addColorStop(0, '#b5e8ffaa');
      aura.addColorStop(1, '#c8eeff00');
      ctx.fillStyle = aura;
      ctx.fillRect(head - 61, centerY - 61, 122, 122);
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    startedAt = null;
  }

  function resize() {
    const { width: cssWidth, height: cssHeight } = cover.getBoundingClientRect();
    if (!cssWidth || !cssHeight) return;
    const pixelRatio = Math.min(devicePixelRatio || 1, 3);
    canvas.width = Math.round(cssWidth * pixelRatio);
    canvas.height = Math.round(cssHeight * pixelRatio);
    const scale = canvas.width / width;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    readColumns(cssWidth);
    if (!frame) paint(1);
    cover.dataset.waveReady = '';
  }

  function step(now) {
    startedAt ??= now;
    const progress = clamp((now - startedAt) / duration);
    paint(progress);
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  }

  function play() {
    if (reducedMotion.matches || frame || document.hidden) return;
    frame = requestAnimationFrame(step);
  }

  resize();
  new ResizeObserver(resize).observe(cover);
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !hasPlayed) {
      hasPlayed = true;
      play();
    }
  }, { threshold: .3 });
  observer.observe(cover);
  cover.addEventListener('pointerenter', () => {
    if (canHover.matches && hasPlayed) play();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      stop();
      paint(1);
    }
  });
})();
