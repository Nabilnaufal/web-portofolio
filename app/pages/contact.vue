<script setup>
const email = 'naufalnabil917@gmail.com';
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
    value: 'linkedin.com/in/naufal-nabil-0171b9382',
    href: 'https://www.linkedin.com/in/naufal-nabil-0171b9382/',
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
  <section class="mx-auto w-full max-w-[1416px] px-5 pb-20 pt-12 sm:px-8 lg:pt-16">
    <p class="type-hand text-xl text-green">— Contact</p>
    <h1 class="type-title display-title mt-3 max-w-3xl" data-shadow="Let's build something useful." v-reveal v-hatch>Let's build something useful.</h1>
    <p class="type-body mt-4 max-w-xl text-ink/70" v-reveal="80">
      Have a product idea, a system that needs fixing, or a mobile app ready to ship? Send a short
      note about the problem and the context. I will reply with a clear next step.
    </p>

    <div class="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr]" v-reveal>
      <div class="sheet-card p-6 sm:p-8" v-tilt="4">
        <p class="type-hand text-xl text-green">Email</p>
        <button class="btn btn-dark mt-3" @click="copyEmail">
          {{ email }}
          <span class="text-paper/60">{{ copied ? '· copied' : '· copy' }}</span>
        </button>
        <div class="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
          <div>
            <p class="type-hand text-xl text-green">Availability</p>
            <p class="type-sub mt-1 text-ink/70">Open to freelance work and collaborations.</p>
          </div>
          <div>
            <p class="type-hand text-xl text-green">Response</p>
            <p class="type-sub mt-1 text-ink/70">Usually within one or two days.</p>
          </div>
        </div>
      </div>

      <div class="sheet-card" v-tilt="4">
        <a
          v-for="channel in channels"
          :key="channel.label"
          :href="channel.href"
          target="_blank"
          rel="noreferrer"
          class="block border-b border-line p-5 transition-colors hover:bg-paper sm:p-6"
        >
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="type-hand text-xl text-green">{{ channel.label }}</p>
              <p class="mt-1 text-sm font-medium">{{ channel.value }}</p>
              <p class="type-mono mt-1 text-muted">{{ channel.note }}</p>
            </div>
            <span class="text-lg text-muted" aria-hidden="true">↗</span>
          </div>
        </a>
        <div class="p-5 sm:p-6">
          <p class="type-hand text-xl text-green">Location</p>
          <p class="type-sub mt-1 text-ink/70">Medan, Indonesia / UTC+7</p>
        </div>
      </div>
    </div>

    <section class="mt-20 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between" v-reveal>
      <p class="type-body max-w-xl text-ink/70">
        Not sure where to start? Tell me the problem, and we can figure out the shape of it together.
      </p>
      <a class="btn btn-outline shrink-0" href="mailto:naufalnabil917@gmail.com">Send an email ↗</a>
    </section>
  </section>
</template>
