<script setup>
import { experience } from '~/data/portfolio';
</script>

<template>
  <section class="mx-auto w-full max-w-[1416px] px-5 pb-20 pt-12 sm:px-8 lg:pt-16">
    <p class="type-hand text-xl text-green">— Experience</p>
    <h1 class="type-title display-title mt-3 max-w-3xl" data-shadow="What I've been building." v-reveal v-hatch>What I've been building.</h1>
    <p class="type-body mt-4 max-w-xl text-ink/70" v-reveal="80">
      A timeline of the work behind the projects — web systems, mobile apps, and the tooling I keep using.
    </p>

    <ol class="timeline mt-12">
      <li v-for="(item, index) in experience" :key="item.role" class="timeline-row" v-reveal="index * 60">
        <span class="timeline-dot" aria-hidden="true"></span>
        <article class="sheet-card p-5 sm:p-7" v-tilt="2">
          <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p class="type-mono text-green">{{ item.period }}</p>
            <p class="type-hand text-lg text-green">{{ item.context }}</p>
          </div>
          <h2 class="mt-2 text-2xl font-semibold tracking-tight">{{ item.role }}</h2>
          <p class="type-sub mt-2 max-w-2xl text-ink/70">{{ item.summary }}</p>
          <ul class="mt-4 space-y-2 border-t border-line pt-4">
            <li v-for="point in item.points" :key="point" class="flex gap-3 text-sm leading-6 text-ink/75">
              <span class="mt-[.55rem] size-1.5 shrink-0 rounded-full bg-green/70" aria-hidden="true"></span>
              {{ point }}
            </li>
          </ul>
          <p class="type-mono mt-5 text-muted">{{ item.stack }}</p>
        </article>
      </li>
    </ol>

    <section class="mt-16 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between" v-reveal>
      <p class="type-body max-w-xl text-ink/70">
        Want the short version, or the details behind any of these? I'm happy to walk through them.
      </p>
      <NuxtLink class="btn btn-dark shrink-0" to="/contact">Get in touch ↗</NuxtLink>
    </section>
  </section>
</template>
