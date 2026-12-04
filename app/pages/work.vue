<script setup>
import { projects } from '~/data/portfolio';
</script>

<template>
  <section class="border-b border-line px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
    <div class="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[.2em] text-paper/35">
      <span>session_01 / selected work</span>
      <span>{{ projects.length }} projects · node_026</span>
    </div>

    <div class="mb-8 max-w-3xl">
      <p class="type-label text-paper/40">02 / selected work</p>
      <h1 class="type-title mt-4">Things I have shipped.</h1>
      <p class="type-body mt-5 text-paper/60">
        A small collection of backend and mobile projects. Each one started with a practical problem
        and ended with something people could actually use.
      </p>
    </div>

    <div class="grid gap-3 lg:grid-cols-3">
      <article
        v-for="project in projects"
        :key="project.id"
        class="terminal-pane flex flex-col p-5 transition-colors hover:border-paper/60 sm:p-6"
      >
        <div class="type-meta flex items-center justify-between text-paper/35">
          <span>{{ project.id }}</span>
          <span>{{ project.type }} / {{ project.year }}</span>
        </div>
        <h2 class="mt-5 text-3xl font-extrabold uppercase tracking-tight">{{ project.name }}</h2>
        <p class="type-sub mt-4 text-paper/60">{{ project.description }}</p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span v-for="tech in project.stack" :key="tech" class="type-meta border border-line px-2 py-1 text-paper/50">
            {{ tech }}
          </span>
        </div>
        <div class="mt-auto border-t border-line pt-4">
          <p class="type-meta text-paper/35">result</p>
          <p class="type-sub mt-1 text-paper/80">{{ project.metric }}</p>
        </div>
      </article>
    </div>

    <div class="terminal-pane mt-3 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p class="type-sub max-w-2xl text-paper/60">
        These are selected projects. More experiments and smaller builds live on GitHub.
      </p>
      <NuxtLink class="type-label shrink-0 border border-paper bg-paper px-4 py-3 font-bold text-ink transition-transform hover:translate-x-0.5 hover:translate-y-0.5" to="/contact">
        start a project ↗
      </NuxtLink>
    </div>
  </section>
</template>
