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
      el.classList.add('tilt');

      function apply(now?: number) {
        frame = 0;
        const elapsed = lastTime ? Math.min(now! - lastTime, 50) : 16.7;
        lastTime = now || 0;
        // Frame-rate independent easing so the motion feels the same at 60Hz and 144Hz.
        const ease = 1 - Math.pow(1 - 0.16, elapsed / 16.7);
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        const x = currentX;
        const y = currentY;
        // Use the element's layout size (not its transformed bounding box) to avoid feedback jitter.
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const px = w / 2 + x * w;
        const py = h / 2 + y * h;
        el.style.setProperty('--card-w', `${w}px`);
        el.style.setProperty('--card-h', `${h}px`);
        el.style.setProperty('--card-shadow-x', `${(-x * 26).toFixed(1)}px`);
        el.style.setProperty('--card-shadow-y', `${(-y * 20).toFixed(1)}px`);
        el.style.setProperty('--lens-x', `${(px - w * 0.17).toFixed(1)}px`);
        el.style.setProperty('--lens-y', `${(py - w * 0.17).toFixed(1)}px`);
        el.style.setProperty('--sheen-x', `${(px - w / 2).toFixed(1)}px`);
        el.style.setProperty('--sheen-y', `${(py - h / 2).toFixed(1)}px`);
        el.style.transform = `perspective(800px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-8px) scale(1.015)`;
        const settled = Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001;
        if (settled) lastTime = 0;
        else frame = requestAnimationFrame(apply);
      }

      function onMove(event: PointerEvent) {
        const rect = el.getBoundingClientRect();
        const w = el.offsetWidth || 1;
        const h = el.offsetHeight || 1;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        targetX = (event.clientX - cx) / w;
        targetY = (event.clientY - cy) / h;
        frame ||= requestAnimationFrame(apply);
      }

      function reset() {
        targetX = 0;
        targetY = 0;
        frame ||= requestAnimationFrame(apply);
      }

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', reset);
      tiltCleanups.set(el, () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', reset);
        if (frame) cancelAnimationFrame(frame);
      });
    },
    unmounted(el: HTMLElement) {
      tiltCleanups.get(el)?.();
      tiltCleanups.delete(el);
    },
  });
});
