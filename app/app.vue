<script setup>
const route = useRoute();
const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <svg class="pointer-events-none absolute size-0" aria-hidden="true" focusable="false">
      <filter id="pencil-rough" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>

    <header class="sticky top-0 z-30 bg-paper/90 backdrop-blur">
      <div class="sketch-rule mx-auto flex w-full max-w-[1120px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <NuxtLink class="brand flex items-center gap-3 text-[15px] font-semibold tracking-tight" to="/home">
          <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M4 25V7l12 8v10L4 17M16 15V5l12 8v14L16 19" />
          </svg>
          naufal nabil
        </NuxtLink>
        <div class="flex items-center gap-8">
          <nav class="flex items-center gap-7 text-sm">
            <NuxtLink
              v-for="item in navItems"
              :key="item.id"
              :to="`/${item.id}`"
              :class="['nav-link', route.name === item.id ? 'active' : '']"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
          <a class="btn btn-dark hidden sm:inline-flex" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </header>

    <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />

    <footer class="mt-auto border-t border-line">
      <div class="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p class="type-hand text-xl text-green">built with intention, 2026</p>
        <div class="type-mono flex flex-wrap items-center gap-x-5 gap-y-2 text-muted">
          <a class="hover:text-green" href="mailto:hello@naufalnabil.dev">hello@naufalnabil.dev</a>
          <a class="hover:text-green" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer">github</a>
          <a class="hover:text-green" href="https://www.linkedin.com/in/naufal-nabil" target="_blank" rel="noreferrer">linkedin</a>
        </div>
      </div>
    </footer>
  </div>
</template>
