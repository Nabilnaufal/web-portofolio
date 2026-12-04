<script setup>
const email = 'hello@naufalnabil.dev';
const copied = ref(false);

const channels = [
  {
    label: 'GitHub',
    value: 'github.com/Nabilnaufal',
    href: 'https://github.com/Nabilnaufal',
    note: 'source code and experiments',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/naufal-nabil',
    href: 'https://www.linkedin.com/in/naufal-nabil',
    note: 'professional profile',
  },
];

function copyEmail() {
  navigator.clipboard?.writeText(email);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 2000);
}
</script>

<template>
  <section class="border-b border-line px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
    <div class="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[.2em] text-paper/35">
      <span>session_02 / contact</span>
      <span>channel open · node_026</span>
    </div>

    <div class="grid gap-3 lg:grid-cols-[1.1fr_.9fr]">
      <div class="terminal-pane p-6 sm:p-10">
        <p class="type-label text-paper/40">03 / contact</p>
        <h1 class="type-title mt-4">Let's build something useful.</h1>
        <p class="type-body mt-6 max-w-xl text-paper/60">
          Have a product idea, a system that needs fixing, or a mobile app ready to ship? Send a short
          note about the problem and the context. I will reply with a clear next step.
        </p>

        <div class="mt-8">
          <p class="type-meta text-paper/35">email</p>
          <button
            class="type-label group mt-2 flex items-center gap-3 border border-paper px-4 py-3 text-paper transition-colors hover:bg-paper hover:text-ink"
            @click="copyEmail"
          >
            {{ email }}
            <span class="text-paper/40 group-hover:text-ink/50">{{ copied ? '[ copied ]' : '[ copy ]' }}</span>
          </button>
        </div>

        <div class="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
          <div>
            <p class="type-meta text-paper/35">availability</p>
            <p class="type-sub mt-2 text-paper/70">Open to freelance work and collaborations.</p>
          </div>
          <div>
            <p class="type-meta text-paper/35">response</p>
            <p class="type-sub mt-2 text-paper/70">Usually within one or two days.</p>
          </div>
        </div>
      </div>

      <div class="terminal-pane">
        <div class="terminal-bar"><span>other_channels</span><span>02</span></div>
        <a
          v-for="channel in channels"
          :key="channel.label"
          :href="channel.href"
          target="_blank"
          rel="noreferrer"
          class="group flex items-center justify-between gap-4 border-b border-line p-5 transition-colors last:border-b-0 hover:bg-paper hover:text-ink sm:p-6"
        >
          <span>
            <span class="type-meta block text-paper/35 group-hover:text-ink/50">{{ channel.label }}</span>
            <span class="type-sub mt-1 block">{{ channel.value }}</span>
            <span class="type-meta mt-2 block text-paper/40 group-hover:text-ink/50">{{ channel.note }}</span>
          </span>
          <span class="type-label shrink-0 text-paper/50 group-hover:text-ink">↗</span>
        </a>
        <div class="p-5 sm:p-6">
          <p class="type-meta text-paper/35">location</p>
          <p class="type-sub mt-1 text-paper/70">Medan, Indonesia / UTC+7</p>
        </div>
      </div>
    </div>
  </section>
</template>
