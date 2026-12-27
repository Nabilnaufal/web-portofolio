export default defineNuxtPlugin((nuxtApp) => {
  const revealCleanups = new WeakMap<HTMLElement, () => void>();
  const hatchCleanups = new WeakMap<HTMLElement, () => void>();
  const tiltCleanups = new WeakMap<HTMLElement, () => void>();

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !('IntersectionObserver' in window)) return;

      const delay = Number(binding.value) || 0;
      el.classList.add('reveal');
      if (delay > 0) el.style.transitionDelay = `${delay}ms`;

      // Above-the-fold content shows right away; the observer is only for
      // elements the visitor has to scroll to.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        requestAnimationFrame(() => el.classList.add('is-revealed'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          el.classList.add('is-revealed');
          observer.disconnect();
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
      revealCleanups.set(el, () => observer.disconnect());
    },
    unmounted(el: HTMLElement) {
      revealCleanups.get(el)?.();
      revealCleanups.delete(el);
    },
  });

  nuxtApp.vueApp.directive('hatch', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;

      let frame = 0;
      let pending: PointerEvent | null = null;

      function apply() {
        frame = 0;
        if (!pending) return;
        const rect = el.getBoundingClientRect();
        const x = (pending.clientX - rect.left) / rect.width - 0.5;
        const y = (pending.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--shadow-x', `${(-x * 18).toFixed(1)}px`);
        el.style.setProperty('--shadow-y', `${(-y * 12).toFixed(1)}px`);
        pending = null;
      }

      function onMove(event: PointerEvent) {
        pending = event;
        frame ||= requestAnimationFrame(apply);
      }

      function reset() {
        pending = null;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        el.style.removeProperty('--shadow-x');
        el.style.removeProperty('--shadow-y');
      }

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', reset);
      hatchCleanups.set(el, () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', reset);
        if (frame) cancelAnimationFrame(frame);
      });
    },
    unmounted(el: HTMLElement) {
      hatchCleanups.get(el)?.();
      hatchCleanups.delete(el);
    },
  });

  nuxtApp.vueApp.directive('tilt', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !window.matchMedia('(pointer: fine)').matches) return;

      const max = Number(binding.value) || 4;
      let frame = 0;
      let lastTime = 0;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let targetLift = 0;
      let currentLift = 0;
      // Untransformed box, so the tilt target never chases its own rotated bounds.
      let box = { left: 0, top: 0, width: 1, height: 1 };
      el.classList.add('tilt');

      function measure() {
        const previous = el.style.transform;
        el.style.transform = 'none';
        box = el.getBoundingClientRect();
        el.style.transform = previous;
      }

      function apply(now?: number) {
        frame = 0;
        const elapsed = lastTime ? Math.min(now! - lastTime, 50) : 16.7;
        lastTime = now || 0;
        // Frame-rate independent easing: responsive but still smoothed.
        const ease = 1 - Math.pow(1 - 0.5, elapsed / 16.7);
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentLift += (targetLift - currentLift) * ease;
        const x = currentX;
        const y = currentY;
        const w = box.width || el.offsetWidth;
        const h = box.height || el.offsetHeight;
        const px = w / 2 + x * w;
        const py = h / 2 + y * h;
        el.style.setProperty('--card-w', `${w.toFixed(1)}px`);
        el.style.setProperty('--card-h', `${h.toFixed(1)}px`);
        el.style.setProperty('--card-shadow-x', `${(-x * 26).toFixed(1)}px`);
        el.style.setProperty('--card-shadow-y', `${(-y * 20).toFixed(1)}px`);
        el.style.setProperty('--lens-x', `${(px - w * 0.17).toFixed(1)}px`);
        el.style.setProperty('--lens-y', `${(py - w * 0.17).toFixed(1)}px`);
        el.style.setProperty('--sheen-x', `${(px - w / 2).toFixed(1)}px`);
        el.style.setProperty('--sheen-y', `${(py - h / 2).toFixed(1)}px`);
        el.style.transform = `perspective(800px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(${(-8 * currentLift).toFixed(2)}px) scale(${(1 + 0.015 * currentLift).toFixed(4)})`;
        const settled =
          Math.abs(targetX - currentX) < 0.001 &&
          Math.abs(targetY - currentY) < 0.001 &&
          Math.abs(targetLift - currentLift) < 0.001;
        if (settled) {
          lastTime = 0;
          // Rest fully upright so the card drops back down after the pointer leaves.
          if (!targetLift && !targetX && !targetY) {
            currentX = 0;
            currentY = 0;
            currentLift = 0;
            el.style.transform = '';
          }
        } else {
          frame = requestAnimationFrame(apply);
        }
      }

      function onMove(event: PointerEvent) {
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        targetX = (event.clientX - cx) / (box.width || 1);
        targetY = (event.clientY - cy) / (box.height || 1);
        targetLift = 1;
        frame ||= requestAnimationFrame(apply);
      }

      function reset() {
        targetX = 0;
        targetY = 0;
        targetLift = 0;
        frame ||= requestAnimationFrame(apply);
      }

      measure();
      el.addEventListener('pointerenter', measure);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', reset);
      el.addEventListener('pointercancel', reset);
      window.addEventListener('blur', reset);
      window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('resize', measure);
      tiltCleanups.set(el, () => {
        el.removeEventListener('pointerenter', measure);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', reset);
        el.removeEventListener('pointercancel', reset);
        window.removeEventListener('blur', reset);
        window.removeEventListener('scroll', measure);
        window.removeEventListener('resize', measure);
        if (frame) cancelAnimationFrame(frame);
      });
    },
    unmounted(el: HTMLElement) {
      tiltCleanups.get(el)?.();
      tiltCleanups.delete(el);
    },
  });
});
