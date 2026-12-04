<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();
const navItems = [
  { id: 'home', label: 'home' },
  { id: 'stack', label: 'stack' },
  { id: 'work', label: 'work' },
  { id: 'contact', label: 'contact' },
];
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-ink text-paper">
    <div class="mx-auto min-h-screen max-w-[1680px] bg-ink/95">
      <header class="sticky top-0 z-10 border-b border-line bg-ink/95 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
        <div class="flex items-center justify-between gap-6"><RouterLink class="text-[11px] uppercase tracking-[.2em] text-paper" to="/home">naufal nabil / portfolio</RouterLink><a class="group flex items-center gap-2 border border-line px-3 py-2 text-left text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer"><svg class="size-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.1c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.82 1.19 3.08 0 4.42-2.7 5.4-5.27 5.69.42.36.78 1.08.78 2.18v3.23c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg><span class="text-[9px] uppercase tracking-[.15em]">@nabilnaufal</span><span class="text-[10px]">↗</span></a><div class="flex items-center gap-3 text-[10px] uppercase tracking-[.15em] text-paper/45"><span class="hidden sm:inline">system: online</span><span class="flex items-center gap-2 text-paper"><i class="pulse-dot size-1.5 rounded-full bg-paper"></i> available</span></div></div>
        <nav class="mt-4 flex gap-2 overflow-x-auto pb-0.5 text-[10px] uppercase tracking-wider"><RouterLink v-for="(item, index) in navItems" :key="item.id" :to="`/${item.id}`" :class="['shrink-0 border px-3 py-2 transition-colors', route.name === item.id ? 'border-paper bg-paper text-ink' : 'border-line text-paper/55 hover:border-paper/50 hover:text-paper']">[0{{ index + 1 }}] {{ item.label }}</RouterLink></nav>
      </header>

      <div class="border-b border-line bg-[#111111] px-5 py-2.5 text-[9px] uppercase tracking-[.28em] text-paper/40 sm:px-8 lg:px-12"><div class="overflow-hidden border-y border-line"><div class="marquee-track whitespace-nowrap"><div class="marquee-group"><span>backend systems // mobile experiences // thoughtful software //</span><span>backend systems // mobile experiences // thoughtful software //</span></div><div aria-hidden="true" class="marquee-group"><span>backend systems // mobile experiences // thoughtful software //</span><span>backend systems // mobile experiences // thoughtful software //</span></div></div></div></div>

      <RouterView v-slot="{ Component }"><Transition name="page" mode="out-in"><component :is="Component" /></Transition></RouterView>

      <footer class="flex flex-col justify-between gap-3 border-t border-line px-5 py-5 text-[9px] uppercase tracking-wider text-paper/35 sm:flex-row sm:px-8 lg:px-12"><span>© 2024 naufal nabil / built with intention</span><span>no templates. just useful software<span class="cursor-blink text-paper">_</span></span></footer>
    </div>
  </main>
</template>
