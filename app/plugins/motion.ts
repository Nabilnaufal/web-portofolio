export default defineNuxtPlugin((nuxtApp) => {
  const cleanups = new WeakMap<HTMLElement, () => void>();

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
      cleanups.set(el, () => observer.disconnect());
    },
    unmounted(el: HTMLElement) {
      cleanups.get(el)?.();
      cleanups.delete(el);
    },
  });

  nuxtApp.vueApp.directive('tilt', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !window.matchMedia('(pointer: fine)').matches) return;

      const max = Number(binding.value) || 4;
      let frame = 0;
      let pending: PointerEvent | null = null;
      el.classList.add('tilt');

      function apply() {
        frame = 0;
        if (!pending) return;
        const rect = el.getBoundingClientRect();
        const x = (pending.clientX - rect.left) / rect.width - 0.5;
        const y = (pending.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-2px)`;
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
        el.style.transform = '';
      }

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', reset);
      cleanups.set(el, () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', reset);
        if (frame) cancelAnimationFrame(frame);
      });
    },
    unmounted(el: HTMLElement) {
      cleanups.get(el)?.();
      cleanups.delete(el);
    },
  });
});
