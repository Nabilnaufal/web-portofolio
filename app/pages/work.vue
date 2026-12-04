<script setup>
import { projects } from '~/data/portfolio';

const expanded = ref('');
const readmes = reactive({});
const pending = reactive({});
const errors = reactive({});

const repoUrl = (repo) => `https://github.com/Nabilnaufal/${repo}`;

function sanitizeReadme(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, iframe, object, embed, link, meta, svg, .anchor').forEach((element) => element.remove());
  doc.querySelectorAll('*').forEach((element) => {
    for (const attribute of [...element.attributes]) {
      if (attribute.name.toLowerCase().startsWith('on') || /^javascript:/i.test(attribute.value.trim())) {
        element.removeAttribute(attribute.name);
      }
    }
  });
  return doc.body.innerHTML;
}

async function toggle(project) {
  if (expanded.value === project.repo) {
    expanded.value = '';
    return;
  }
  expanded.value = project.repo;
  if (readmes[project.repo] || pending[project.repo]) return;

  pending[project.repo] = true;
  delete errors[project.repo];
  try {
    const response = await fetch(`https://api.github.com/repos/Nabilnaufal/${project.repo}/readme`, {
      headers: { Accept: 'application/vnd.github.html+json' },
    });
    if (!response.ok) throw new Error(String(response.status));
    readmes[project.repo] = sanitizeReadme(await response.text());
  } catch {
    errors[project.repo] = 'Could not load the README right now.';
  } finally {
    delete pending[project.repo];
  }
}
</script>

<template>
  <section class="border-b border-line px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
    <div class="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[.2em] text-paper/35">
      <span>session_01 / work</span>
      <span>{{ projects.length }} panels · node_026</span>
    </div>

    <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div class="max-w-2xl">
        <p class="type-label text-paper/40">02 / work</p>
        <h1 class="type-title mt-4">Projects</h1>
      </div>
      <p class="type-meta max-w-xs text-paper/35 sm:text-right">
        click a panel to expand /<br />readme fetched live
      </p>
    </div>

    <div class="grid gap-3 lg:grid-cols-2">
      <article
        v-for="project in projects"
        :key="project.repo"
        class="terminal-pane overflow-hidden transition-colors"
        :class="expanded === project.repo ? 'border-paper/70' : 'hover:border-paper/50'"
      >
        <button type="button" class="group block w-full text-left" :aria-expanded="expanded === project.repo" @click="toggle(project)">
          <div class="relative aspect-[2/1] overflow-hidden bg-[#151515]">
            <img
              :src="project.cover"
              :alt="`${project.name} repository preview`"
              class="h-full w-full object-cover opacity-70 grayscale transition-opacity duration-300 group-hover:opacity-90"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" aria-hidden="true"></div>
            <span class="type-meta absolute left-3 top-3 border border-paper/30 bg-ink/85 px-2 py-1 text-paper/80">panel {{ project.id }}</span>
            <span class="type-meta absolute bottom-3 right-3 border border-paper/40 bg-ink/85 px-2 py-1 text-paper">{{ expanded === project.repo ? 'close' : 'expand' }}</span>
          </div>
          <div class="p-5 sm:p-6">
            <span class="type-meta inline-block border border-line px-2 py-1 text-paper/55">{{ project.language }}</span>
            <h2 class="mt-4 text-2xl font-extrabold uppercase tracking-tight">{{ project.name }}</h2>
            <p class="type-sub mt-2 text-paper/60">{{ project.description }}</p>
          </div>
        </button>

        <div v-if="expanded === project.repo" class="border-t border-line p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="type-meta text-paper/40">readme from repo</p>
            <a
              :href="repoUrl(project.repo)"
              target="_blank"
              rel="noreferrer"
              class="type-label border border-line px-3 py-2 text-paper/70 transition-colors hover:border-paper hover:text-paper"
            >
              open repo ↗
            </a>
          </div>
          <p v-if="pending[project.repo]" class="type-sub mt-4 text-paper/45">loading readme...</p>
          <p v-else-if="errors[project.repo]" class="type-sub mt-4 text-paper/45">{{ errors[project.repo] }}</p>
          <div
            v-else
            class="readme type-sub mt-4 max-h-[420px] overflow-y-auto border border-line bg-[#0d0d0d] p-4 sm:p-5"
            v-html="readmes[project.repo]"
          ></div>
        </div>
      </article>
    </div>

    <div class="terminal-pane mt-3 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p class="type-sub max-w-2xl text-paper/60">
        More experiments and smaller builds live on GitHub.
      </p>
      <a
        class="type-label shrink-0 border border-paper bg-paper px-4 py-3 font-bold text-ink transition-transform hover:translate-x-0.5 hover:translate-y-0.5"
        href="https://github.com/Nabilnaufal"
        target="_blank"
        rel="noreferrer"
      >
        visit github ↗
      </a>
    </div>
  </section>
</template>
