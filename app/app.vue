<script setup>
const route = useRoute();
const dark = ref(false);
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function applyTheme(value) {
  document.documentElement.classList.toggle('dark', value);
  document.documentElement.style.colorScheme = value ? 'dark' : 'light';
}

function toggleTheme() {
  dark.value = !dark.value;
  localStorage.setItem('theme', dark.value ? 'dark' : 'light');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const commit = () => {
    document.documentElement.classList.add('theme-transition');
    applyTheme(dark.value);
    setTimeout(() => document.documentElement.classList.remove('theme-transition'), 450);
  };
  if (!reduced && document.startViewTransition) {
    document.startViewTransition(commit);
  } else {
    commit();
  }
}

onMounted(() => {
  const stored = localStorage.getItem('theme');
  dark.value = stored
    ? stored === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(dark.value);
});
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <svg class="pointer-events-none absolute size-0" aria-hidden="true" focusable="false">
      <filter id="pencil-rough" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>

    <header class="relative z-30 bg-transparent">
      <div class="sketch-rule mx-auto flex w-full max-w-[1416px] items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <NuxtLink class="brand flex items-center gap-3 text-[18px] font-semibold tracking-tight" to="/home">
          <img class="brand-mark" src="/n-logo.png" alt="" aria-hidden="true" />
          Naufal Nabil
        </NuxtLink>
        <div class="flex items-center gap-4 sm:gap-6">
          <nav class="flex items-center gap-5 text-sm sm:gap-8 sm:text-base">
            <NuxtLink
              v-for="item in navItems"
              :key="item.id"
              :to="`/${item.id}`"
              :class="['nav-link', route.name === item.id ? 'active' : '']"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
          <button
            type="button"
            class="theme-toggle"
            :aria-label="dark ? 'Switch to light theme' : 'Switch to dark theme'"
            :aria-pressed="dark"
            :title="dark ? 'Light mode' : 'Dark mode'"
            @click="toggleTheme"
          >
            <svg v-if="dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.4M12 19.1v2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.8 19.2l1.7-1.7M17.5 6.5l1.7-1.7" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
            </svg>
          </button>
          <a class="btn btn-dark hidden items-center text-[15px] sm:inline-flex" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer">
            <svg class="github-mark" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M12 .6a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.16c-3.17.69-3.84-1.34-3.84-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.53-.29-5.18-1.26-5.18-5.62 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.13 1.16a10.86 10.86 0 0 1 5.7 0c2.18-1.46 3.13-1.16 3.13-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.37-2.66 5.33-5.2 5.61.41.36.78 1.07.78 2.16v3.2c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .6Z" />
            </svg>
            GitHub ↗
          </a>
        </div>
      </div>
    </header>

    <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />

    <footer class="mt-auto border-t border-line">
      <div class="mx-auto flex w-full max-w-[1416px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p class="type-hand text-xl text-green">built with intention, 2026</p>
        <div class="type-mono flex flex-wrap items-center gap-x-5 gap-y-2 text-muted">
          <a class="hover:text-green" href="mailto:naufalnabil917@gmail.com">naufalnabil917@gmail.com</a>
          <a class="hover:text-green" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer">github</a>
          <a class="hover:text-green" href="https://www.linkedin.com/in/naufal-nabil-0171b9382/" target="_blank" rel="noreferrer">linkedin</a>
        </div>
      </div>
    </footer>
  </div>
</template>
