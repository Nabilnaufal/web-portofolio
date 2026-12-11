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
        el.style.transform = '';
        el.style.removeProperty('--card-shadow-x');
        el.style.removeProperty('--card-shadow-y');
        el.style.removeProperty('--spot-x');
        el.style.removeProperty('--spot-y');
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
      let active = false;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      el.classList.add('tilt');

      function apply() {
        frame = 0;
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
        const x = currentX;
        const y = currentY;
        el.style.setProperty('--spot-x', `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--spot-y', `${((y + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--card-shadow-x', `${(-x * 14).toFixed(1)}px`);
        el.style.setProperty('--card-shadow-y', `${(-y * 10).toFixed(1)}px`);
        el.style.transform = `perspective(700px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(10px) translateY(-5px)`;
        if (active || Math.abs(currentX) > 0.001 || Math.abs(currentY) > 0.001) {
          frame = requestAnimationFrame(apply);
        }
      }

      function onMove(event: PointerEvent) {
        const rect = el.getBoundingClientRect();
        targetX = (event.clientX - rect.left) / rect.width - 0.5;
        targetY = (event.clientY - rect.top) / rect.height - 0.5;
        active = true;
        frame ||= requestAnimationFrame(apply);
      }

      function reset() {
        active = false;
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
