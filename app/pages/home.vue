<script setup>
const details = [
  { label: 'Role', value: 'Full-stack web & mobile developer' },
  { label: 'Location', value: 'Medan, Indonesia / UTC+7' },
  { label: 'Status', value: 'Open to freelance work' },
];

const skills = [
  {
    title: 'Full-stack web',
    description: 'Interfaces, APIs, authentication, and data models that work together as one product.',
    stack: 'Vue · Node.js · Laravel',
  },
  {
    title: 'Mobile apps',
    description: 'Lightweight Flutter apps with offline-first data and clear, predictable interactions.',
    stack: 'Flutter · Firebase',
  },
  {
    title: 'Data & infrastructure',
    description: 'Schemas, queries, and caching that keep web and mobile products fast and easy to reason about.',
    stack: 'PostgreSQL · MySQL · Redis',
  },
];

const toolkit = ['Go', 'Node.js', 'Laravel', 'Flutter', 'Vue', 'PostgreSQL', 'MySQL', 'Redis', 'Docker'];

const gear = [
  { label: 'OS', value: 'Arch Linux' },
  { label: 'Window manager', value: 'Hyprland' },
  { label: 'Laptop', value: 'ASUS VivoBook 14 (M1403QA)' },
  { label: 'Keyboard', value: 'Leobog Hi75C Pro' },
  { label: 'Editor', value: 'Neovim' },
  { label: 'AI tooling', value: 'OpenCode' },
  { label: 'Terminal', value: 'kitty' },
  { label: 'Shell', value: 'fish' },
];
</script>

<template>
  <section class="mx-auto w-full max-w-[1416px] px-5 pb-20 pt-12 sm:px-8 lg:pt-16">
    <div class="announce-pill" v-reveal>
      <span class="announce-new">new</span>
      <span>full-stack web &amp; mobile developer</span>
      <span aria-hidden="true">→</span>
    </div>

    <div class="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <h1 class="type-master hero-title max-w-4xl" v-reveal="80" v-hatch>
          <span class="hatch" data-shadow="Full-stack web apps">Full-stack web apps</span><br />
          <span class="hatch" data-shadow="and mobile apps,">and <span class="scribble">mobile apps</span>,</span><br />
          <span class="hatch" data-shadow="built to last.">built to last.</span>
        </h1>
        <p class="type-body mt-6 max-w-xl text-ink/75">
          I'm Naufal Nabil, a full-stack web and mobile developer based in Medan. I build complete
          products from interface to API and data layer — with a focus on software that stays simple,
          useful, and easy to maintain.
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <NuxtLink class="btn btn-dark" to="/work">View work ↗</NuxtLink>
        <NuxtLink class="btn btn-outline" to="/contact">Get in touch</NuxtLink>
      </div>
    </div>

    <div class="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3" v-reveal>
      <div v-for="detail in details" :key="detail.label">
        <p class="type-hand text-xl text-green">{{ detail.label }}</p>
        <p class="type-sub mt-1 text-ink/75">{{ detail.value }}</p>
      </div>
    </div>

    <section class="mt-20">
      <p class="type-hand text-xl text-green">— Skills</p>
      <div class="mt-4 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 class="type-title">Build it simple.<br />Keep it running.</h2>
        <p class="type-body max-w-xl text-ink/70">
          I care about the parts that are easy to skip: clear APIs, sensible data models, and
          interfaces that stay out of the way. Good software should feel calm on the inside too.
        </p>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-3" v-reveal>
        <article v-for="(skill, index) in skills" :key="skill.title" class="sheet-card p-6" v-tilt="5">
          <p class="type-mono text-green">0{{ index + 1 }}</p>
          <h3 class="mt-3 text-xl font-semibold tracking-tight">{{ skill.title }}</h3>
          <p class="type-sub mt-2 text-ink/70">{{ skill.description }}</p>
          <p class="type-mono mt-5 border-t border-line pt-4 text-muted">{{ skill.stack }}</p>
        </article>
      </div>
    </section>

    <section class="mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="type-hand text-xl text-green">— Languages and tools</p>
          <h2 class="type-title mt-3">The stack I use.</h2>
        </div>
        <p class="type-mono text-muted">{{ toolkit.length }} tools</p>
      </div>

      <div class="mt-8 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3" v-reveal>
        <div v-for="tool in toolkit" :key="tool" class="border-b border-r border-line px-4 py-3 text-sm font-medium">
          {{ tool }}
        </div>
      </div>
    </section>

    <section class="mt-20">
      <p class="type-hand text-xl text-green">— Gear I use</p>
      <h2 class="type-title mt-3">My daily setup.</h2>

      <div class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" v-reveal>
        <div v-for="item in gear" :key="item.label" class="sheet-card p-5" v-tilt="6">
          <p class="type-hand text-xl text-green">{{ item.label }}</p>
          <p class="mt-1 text-sm font-medium leading-6">{{ item.value }}</p>
        </div>
      </div>
    </section>

    <section class="mt-20 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between" v-reveal>
      <div>
        <p class="type-hand text-xl text-green">— Next</p>
        <h2 class="mt-2 text-3xl font-semibold tracking-tight">Tell me what you're trying to build.</h2>
      </div>
      <NuxtLink class="btn btn-dark shrink-0" to="/contact">Start a conversation ↗</NuxtLink>
    </section>
  </section>
</template>
