<script setup>
import { experience, experiencePhotos } from '~/data/portfolio';

const galleryOuter = ref(null);
const gallerySticky = ref(null);
const galleryStrip = ref(null);
let galleryDistance = 0;
let galleryFrame = 0;
let galleryObserver = null;

function syncGalleryLayout() {
  const outer = galleryOuter.value;
  const sticky = gallerySticky.value;
  const strip = galleryStrip.value;
  if (!outer || !sticky || !strip) return;
  galleryDistance = Math.max(0, strip.scrollWidth - strip.clientWidth);
  outer.style.height = `${sticky.offsetHeight + galleryDistance}px`;
  updateGalleryScroll();
}

function updateGalleryScroll() {
  galleryFrame = 0;
  const outer = galleryOuter.value;
  const strip = galleryStrip.value;
  if (!outer || !strip || !galleryDistance) return;
  const top = outer.getBoundingClientRect().top;
  const progress = Math.min(1, Math.max(0, -top / galleryDistance));
  strip.scrollLeft = progress * galleryDistance;
}

function onGalleryScroll() {
  galleryFrame ||= requestAnimationFrame(updateGalleryScroll);
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  syncGalleryLayout();
  window.addEventListener('scroll', onGalleryScroll, { passive: true });
  window.addEventListener('resize', syncGalleryLayout);
  if ('ResizeObserver' in window) {
    galleryObserver = new ResizeObserver(syncGalleryLayout);
    if (gallerySticky.value) galleryObserver.observe(gallerySticky.value);
    if (galleryStrip.value) galleryObserver.observe(galleryStrip.value);
  }
  document.fonts?.ready.then(syncGalleryLayout);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onGalleryScroll);
  window.removeEventListener('resize', syncGalleryLayout);
  galleryObserver?.disconnect();
  if (galleryFrame) cancelAnimationFrame(galleryFrame);
});
</script>

<template>
  <section class="mx-auto w-full max-w-[1416px] px-5 pb-20 pt-12 sm:px-8 lg:pt-16">
    <p class="type-hand text-xl text-green">— Experience</p>
    <h1 class="type-title display-title mt-3 max-w-3xl" data-shadow="Beyond the code." v-reveal v-hatch>Beyond the code.</h1>
    <p class="type-body mt-4 max-w-xl text-ink/70" v-reveal="80">
      Competitions, bootcamps, and community programs I've taken part in outside of shipping projects.
    </p>

    <ol class="timeline mt-12">
      <li
        v-for="(item, index) in experience"
        :key="item.title"
        class="timeline-row"
        :style="{ '--row': index }"
        v-reveal="index * 60"
      >
        <span class="timeline-dot" aria-hidden="true"></span>
        <article class="sheet-card p-5 sm:p-7">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="type-mono text-green">{{ item.date }}</span>
            <span
              class="type-mono border px-2 py-1"
              :class="item.kind === 'Award' ? 'border-green/40 bg-green/10 text-green' : 'border-line bg-paper text-muted'"
            >
              {{ item.kind }}
            </span>
          </div>
          <h2 class="mt-3 text-2xl font-semibold tracking-tight">{{ item.title }}</h2>
          <p class="type-hand mt-1 text-lg text-green">{{ item.organizer }}</p>
          <p class="type-sub mt-2 max-w-2xl text-ink/70">{{ item.summary }}</p>
        </article>
      </li>
    </ol>

    <section ref="galleryOuter" class="photo-pin -mx-5 mt-16 sm:-mx-8">
      <div ref="gallerySticky" class="photo-pin-sticky px-5 sm:px-8">
        <p class="type-hand text-xl text-green">— Photos</p>
        <div class="mt-3 flex flex-wrap items-end justify-between gap-3">
          <h2 class="type-title display-title" data-shadow="Moments and certificates." v-reveal v-hatch>Moments and certificates.</h2>
          <p class="type-mono text-muted">scroll →</p>
        </div>

        <div ref="galleryStrip" class="photo-strip mt-8">
          <figure
            v-for="photo in experiencePhotos"
            :key="photo.src"
            class="photo-card sheet-card group"
          >
            <div class="aspect-[4/3] overflow-hidden border-b border-line bg-paper">
              <img
                :src="photo.src"
                :alt="photo.caption"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption class="flex items-start justify-between gap-3 p-4">
              <span class="type-sub text-ink/75">{{ photo.caption }}</span>
              <span class="type-mono shrink-0 border border-line bg-paper px-2 py-1 text-green">{{ photo.tag }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="mt-16 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between" v-reveal>
      <p class="type-body max-w-xl text-ink/70">
        Want the short version, or the story behind any of these? I'm happy to walk through them.
      </p>
      <NuxtLink class="btn btn-dark shrink-0" to="/contact">Get in touch ↗</NuxtLink>
    </section>
  </section>
</template>
