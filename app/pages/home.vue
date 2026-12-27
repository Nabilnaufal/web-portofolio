<script setup>
const details = [
  { label: 'Role', value: 'Full-stack web & mobile developer' },
  { label: 'Location', value: 'Medan, Indonesia / UTC+7' },
  { label: 'Status', value: 'Open to work & colaborate' },
];

const skills = [
  {
    title: 'Full-stack web',
    description: 'Interfaces, APIs, authentication, and data models that work together as one product.',
    stack: 'Vue · Node.js(Express JS) · Laravel',
  },
  {
    title: 'Mobile apps',
    description: 'Lightweight Flutter apps with offline-first data and clear, predictable interactions.',
    stack: 'Flutter · Firebase · Supabase',
  },
  {
    title: 'Data & infrastructure',
    description: 'Schemas, queries, and caching that keep web and mobile products fast and easy to reason about.',
    stack: 'PostgreSQL · MySQL · Redis',
  },
];

const toolkit = ['Rust', 'Express JS', 'Laravel', 'Flutter', 'Vue', 'PostgreSQL', 'MySQL', 'Redis', 'Git'];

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
    <p class="type-hand text-xl text-green" v-reveal>— My resume</p>

    <div class="hero-grid mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:items-center">
      <div class="hero-copy">
        <h1 class="type-master hero-title max-w-4xl" v-reveal="80" v-hatch>
          <span class="hatch" data-shadow="Fullstack website">Fullstack <span
              class="scribble">website</span></span><br />
          <span class="hatch" data-shadow="& Mobile Apps,">&amp; <span class="scribble">Mobile Apps</span>,</span><br />
          <span class="hatch" data-shadow="Build to last">Build to last</span>
        </h1>
        <p class="type-body mt-6 max-w-xl text-ink/75">
          I'm Naufal Nabil, a full-stack web and mobile developer based in Medan,Indonesia. I build complete
          products from interface to API and data layer — with a focus on software that stays simple,
          useful, and easy to maintain.
        </p>
      </div>
      <div class="hero-actions flex flex-wrap gap-3">
        <NuxtLink class="btn btn-dark" to="/work">View work ↗</NuxtLink>
        <NuxtLink class="btn btn-outline" to="/contact">Get in touch</NuxtLink>
      </div>
      <div class="parallax-soft hero-parallax">
        <figure class="hero-portrait" v-reveal="140" v-tilt="14">
          <img class="portrait-base" src="~/assets/images/graphite-selfie.webp" alt="Naufal Nabil graphite portrait" />
          <span class="portrait-lens" aria-hidden="true">
            <img src="~/assets/images/retro-self-portrait.png" alt="" />
          </span>
          <span class="portrait-sheen" aria-hidden="true"></span>
          <figcaption class="type-hand text-green">— that's me</figcaption>
        </figure>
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
        <h2 class="type-title" v-hatch>
          <span class="hatch" data-shadow="Build it simple.">Build it simple.</span><br />
          <span class="hatch" data-shadow="Keep it running.">Keep it running.</span>
        </h2>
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
          <h2 class="type-title display-title mt-3" data-shadow="The stack I use." v-hatch>The stack I use.</h2>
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
      <h2 class="type-title display-title mt-3" data-shadow="My daily setup." v-hatch>My daily setup.</h2>

      <div class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" v-reveal>
        <div v-for="item in gear" :key="item.label" class="sheet-card p-5" v-tilt="6">
          <p class="type-hand text-xl text-green">{{ item.label }}</p>
          <p class="mt-1 text-sm font-medium leading-6">{{ item.value }}</p>
        </div>
      </div>
    </section>

    <section class="mt-20 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
      v-reveal>
      <div>
        <p class="type-hand text-xl text-green">— Next</p>
        <h2 class="display-title mt-2 text-3xl font-semibold tracking-tight"
          data-shadow="Tell me what you're trying to build." v-hatch>Tell me what you're trying to build.</h2>
      </div>
      <NuxtLink class="btn btn-dark shrink-0" to="/contact">Start a conversation ↗</NuxtLink>
    </section>
  </section>
</template>
