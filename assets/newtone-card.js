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

  // The image is 4:5, cropped vertically at 54%. Match the wave tips to
  // the edges of the photographed prism in those same image coordinates.
  function paintPrismSignal(progress, canvasHeight) {
    const imageHeight = width * 1.25;
    const imageTop = (canvasHeight - imageHeight) * .54;
    const entryX = width * .384;
    const exitX = width * .627;
    const signalY = imageTop + imageHeight * .699;
    const steady = progress >= 1;
    const time = steady ? 0 : progress;
    const pulseX = width * (clamp((progress - .08) / .92) * 1.26 - .12);

    traceSound({
      from: [0, signalY], to: [entryX, signalY],
      color: '#d3f3ff', amplitude: 31, cycles: 8.5, phase: .6,
      startTaper: 0, endTaper: .13, thickness: 5.8,
    }, pulseX, time, steady);

    traceSound({
      from: [entryX, signalY], to: [exitX, signalY],
      color: '#99cfff', amplitude: 12, cycles: 8, phase: .9,
      startTaper: .12, endTaper: .12, thickness: 4.4,
    }, pulseX, time, steady);

    for (const [offset, color, amplitude, cycles, phase] of [
      [-111, '#ff9385', 22, 6.5, .5],
      [0, '#71f5ef', 29, 11.5, 1.5],
      [108, '#cdaaff', 25, 8, 3.1],
    ]) {
      traceSound({
        from: [exitX, signalY], to: [width, signalY + offset],
        fan: .43,
        color, amplitude, cycles, phase,
        startTaper: .19, endTaper: 0, thickness: 5.3,
      }, pulseX - Math.abs(offset) * .12, time, steady);
    }

    for (const [x, y] of [[entryX, signalY], [exitX, signalY]]) {
      const intensity = steady ? 0 : peak(pulseX - x, 34);
      const radius = 19 + 19 * intensity;
      const spot = ctx.createRadialGradient(x, y, 0, x, y, radius);
      spot.addColorStop(0, intensity > .6 ? '#effaffda' : '#bddbff70');
      spot.addColorStop(1, '#c8eeff00');
      ctx.fillStyle = spot;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
  }

  function traceSound(wave, pulseX, time, steady) {
    const [x0, y0] = wave.from;
    const [x1, y1] = wave.to;
    const steps = Math.ceil((x1 - x0) / 2.4);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    for (let index = 1; index <= steps; index++) {
      const fraction = index / steps;
      const x = x0 + (x1 - x0) * fraction;
      const taper = (wave.startTaper ? clamp(fraction / wave.startTaper) : 1) *
        (wave.endTaper ? clamp((1 - fraction) / wave.endTaper) : 1);
      const energy = .25 + .72 * peak(fraction - .38, .16) +
        .52 * peak(fraction - .76, .13) + (steady ? 0 : .55 * peak(x - pulseX, 29));
      const phase = Math.PI * 2 * wave.cycles * fraction + wave.phase - time * 18;
      const motion = .78 * Math.sin(phase) + .22 * Math.sin(phase * 1.64 + wave.phase);
      // Fan out close to the glass, then maintain parallel horizontal tracks.
      const flare = wave.fan ? 1 - (1 - clamp(fraction / wave.fan)) ** 2 : fraction;
      const baseline = y0 + (y1 - y0) * flare;
      ctx.lineTo(x, baseline + taper * energy * wave.amplitude * motion);
    }
    ctx.strokeStyle = wave.color + '2c';
    ctx.lineWidth = wave.thickness + 8;
    ctx.stroke();
    ctx.strokeStyle = wave.color;
    ctx.lineWidth = wave.thickness;
    ctx.stroke();
  }

  function paint(progress) {
    const canvasHeight = width * canvas.height / canvas.width;
    ctx.clearRect(0, 0, width, canvasHeight);
    paintPrismSignal(progress, canvasHeight);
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
