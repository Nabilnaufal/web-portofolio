<script setup>
import profilePhoto from '~/assets/images/retro-self-portrait.png';

const details = [
  { label: 'Role', value: 'Backend & mobile developer' },
  { label: 'Location', value: 'Medan, Indonesia / UTC+7' },
  { label: 'Focus', value: 'Useful, maintainable software' },
  { label: 'Status', value: 'Open to freelance work' },
];

const skills = [
  {
    title: 'Backend systems',
    description: 'APIs, authentication, queues, and data models built to stay reliable as they grow.',
    stack: 'Go · Node.js · Laravel',
  },
  {
    title: 'Mobile apps',
    description: 'Lightweight Flutter apps with offline-first data and clear, predictable interactions.',
    stack: 'Flutter · Firebase',
  },
  {
    title: 'Data & storage',
    description: 'Schemas, queries, and caching that keep products fast and easy to reason about.',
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
  <section class="border-b border-line px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
    <div class="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[.2em] text-paper/35">
      <span>session_00 / introduction</span>
      <span>read-only · node_026</span>
    </div>

    <div class="grid gap-3 lg:grid-cols-[1.45fr_.75fr]">
      <div class="terminal-pane reveal-up p-6 sm:p-10">
        <p class="type-label text-paper/40">01 / introduction</p>
        <h1 class="type-master mt-5">
          Naufal<br />
          <TextType
            text="Nabil"
            as="span"
            :typing-speed="110"
            :pause-duration="1400"
            :deleting-speed="65"
            cursor-character="|"
            cursor-class-name="text-paper/30"
            class-name="text-white"
          />
        </h1>
        <p class="type-body mt-6 max-w-2xl text-paper/65">
          I am a backend and mobile developer based in Medan. I build systems that are simple to use,
          straightforward to maintain, and reliable when real people start depending on them.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink
            class="type-label border border-paper bg-paper px-4 py-3 font-bold text-ink transition-transform hover:translate-x-0.5 hover:translate-y-0.5"
            to="/work"
          >
            view work ↗
          </NuxtLink>
          <NuxtLink
            class="type-label border border-line px-4 py-3 text-paper/70 transition-colors hover:border-paper hover:text-paper"
            to="/contact"
          >
            get in touch
          </NuxtLink>
        </div>
        <dl class="mt-10 grid gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
          <div v-for="detail in details" :key="detail.label">
            <dt class="type-meta text-paper/35">{{ detail.label }}</dt>
            <dd class="type-sub mt-1 text-paper/70">{{ detail.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="flex flex-col gap-3">
        <div class="terminal-pane reveal-up-delay p-4">
          <div class="profile-photo aspect-square">
            <img :src="profilePhoto" alt="Pixel portrait of Naufal Nabil" />
          </div>
          <p class="type-meta mt-3 text-paper/35">pixel self-portrait / 2026</p>
        </div>
        <div class="terminal-pane reveal-up-delay p-5">
          <div class="flex items-center justify-between">
            <p class="type-label text-paper/40">status</p>
            <span class="flex items-center gap-2 type-meta text-paper"><i class="pulse-dot size-1.5 rounded-full bg-paper"></i> online</span>
          </div>
          <h2 class="mt-4 text-4xl font-extrabold uppercase tracking-tight">Available</h2>
          <p class="type-sub mt-2 text-paper/60">Freelance, collaborations, and interesting problems.</p>
          <div class="type-meta mt-5 space-y-1.5 border-t border-line pt-4 text-paper/40">
            <p>response time / 1–2 days</p>
            <p>channel / open</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-3 grid gap-3 lg:grid-cols-[.8fr_1.2fr]">
      <div class="terminal-pane reveal-up p-6 sm:p-8">
        <p class="type-label text-paper/40">02 / skills</p>
        <h2 class="type-title mt-4">Skills</h2>
        <p class="type-sub mt-4 max-w-xs text-paper/55">The areas I work in most days, and the tools I reach for.</p>
      </div>
      <div class="terminal-pane reveal-up-delay">
        <article v-for="area in skills" :key="area.title" class="grid gap-3 border-b border-line p-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6 sm:p-6">
          <div>
            <h3 class="text-xl font-bold uppercase tracking-tight">{{ area.title }}</h3>
            <p class="type-sub mt-2 max-w-xl text-paper/60">{{ area.description }}</p>
          </div>
          <p class="type-meta text-paper/45 sm:pt-1 sm:text-right">{{ area.stack }}</p>
        </article>
      </div>
    </div>

    <div class="terminal-pane mt-3 p-5 sm:p-6">
      <div class="flex items-center justify-between">
        <p class="type-label text-paper/40">languages and tools</p>
        <span class="type-meta text-paper/30">{{ toolkit.length }} tools</span>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
        <div v-for="tool in toolkit" :key="tool" class="type-sub flex items-center gap-2.5 border-b border-line/60 pb-2 text-paper/70">
          <span class="size-1 shrink-0 rounded-full bg-paper/40"></span>{{ tool }}
        </div>
      </div>
    </div>

    <div class="mt-3 grid gap-3 lg:grid-cols-[.8fr_1.2fr]">
      <div class="terminal-pane reveal-up p-6 sm:p-8">
        <p class="type-label text-paper/40">03 / gear i use</p>
        <h2 class="type-title mt-4">Gear</h2>
        <p class="type-sub mt-4 max-w-xs text-paper/55">The setup I use to write, test, and ship code every day.</p>
      </div>
      <div class="terminal-pane reveal-up-delay grid sm:grid-cols-2">
        <article v-for="item in gear" :key="item.label" class="flex flex-col justify-between gap-2 border-b border-line p-5 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 sm:p-6">
          <h3 class="text-lg font-bold uppercase tracking-tight sm:text-xl">{{ item.value }}</h3>
          <p class="type-meta text-paper/45">{{ item.label }}</p>
        </article>
      </div>
    </div>

    <div class="terminal-pane mt-3 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p class="type-sub max-w-2xl text-paper/60">Want to see how these tools turn into real products?</p>
      <NuxtLink class="type-label shrink-0 border border-line px-4 py-3 text-paper/70 transition-colors hover:border-paper hover:text-paper" to="/work">
        see selected work →
      </NuxtLink>
    </div>
  </section>
</template>
