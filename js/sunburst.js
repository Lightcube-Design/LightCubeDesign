function initSunburst() {
  const container = document.getElementById('hero-sunburst');
  if (!container) return;

  const raysGroup = container.querySelector('.sunburst-rays');
  const center = container.querySelector('.sunburst-center');
  if (!raysGroup) return;

  const RAY_COUNT = 28;
  const rays = [];

  if (center) center.setAttribute('opacity', '0');

  for (let i = 0; i < RAY_COUNT; i++) {
    const ray = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    ray.setAttribute('x', '97');
    ray.setAttribute('y', '20');
    ray.setAttribute('width', '6');
    ray.setAttribute('height', '55');
    ray.setAttribute('rx', '1');
    ray.setAttribute('fill', '#8b8b8b');
    ray.setAttribute('transform', `rotate(${(i * 360) / RAY_COUNT} 100 100)`);
    ray.setAttribute('opacity', '0');
    raysGroup.appendChild(ray);
    rays.push(ray);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rays.forEach(ray => ray.setAttribute('opacity', '1'));
    if (center) center.setAttribute('opacity', '1');
    return;
  }

  let index = 0;
  let direction = 1;
  const STEP_MS = 75;
  const PAUSE_MS = 700;
  let timerId = null;

  function clearTimer() {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function step() {
    if (direction === 1) {
      if (index < RAY_COUNT) {
        rays[index].setAttribute('opacity', '1');
        index += 1;
        timerId = setTimeout(step, STEP_MS);
      } else {
        if (center) center.setAttribute('opacity', '1');
        timerId = setTimeout(() => {
          direction = -1;
          step();
        }, PAUSE_MS);
      }
      return;
    }

    if (index === RAY_COUNT) {
      if (center) center.setAttribute('opacity', '0');
      index = RAY_COUNT - 1;
      timerId = setTimeout(step, STEP_MS);
      return;
    }

    if (index >= 0) {
      rays[index].setAttribute('opacity', '0');
      index -= 1;
      timerId = setTimeout(step, STEP_MS);
    } else {
      timerId = setTimeout(() => {
        direction = 1;
        index = 0;
        step();
      }, PAUSE_MS);
    }
  }

  step();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimer();
    } else if (!timerId) {
      step();
    }
  });
}
