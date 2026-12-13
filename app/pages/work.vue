<script setup>
import { projects } from '~/data/portfolio';

const expanded = ref('');
const readmes = reactive({});
const pending = reactive({});
const errors = reactive({});

const repoUrl = (repo) => `https://github.com/Nabilnaufal/${repo}`;

function sanitizeReadme(html, repo) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, iframe, object, embed, link, meta, svg, .anchor').forEach((element) => element.remove());
  doc.querySelectorAll('*').forEach((element) => {
    for (const attribute of [...element.attributes]) {
      if (attribute.name.toLowerCase().startsWith('on') || /^javascript:/i.test(attribute.value.trim())) {
        element.removeAttribute(attribute.name);
      }
    }
  });
  const rawBase = `https://raw.githubusercontent.com/Nabilnaufal/${repo}/main/`;
  doc.querySelectorAll('img').forEach((image) => {
    const src = image.getAttribute('src');
    if (!src || /^(data:|https?:\/\/)/i.test(src)) return;
    image.setAttribute('src', new URL(src.replace(/^\/+/, ''), rawBase).href);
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
    readmes[project.repo] = sanitizeReadme(await response.text(), project.repo);
  } catch {
    errors[project.repo] = 'Could not load the README right now.';
  } finally {
    delete pending[project.repo];
  }
}
</script>

<template>
  <section class="mx-auto w-full max-w-[1416px] px-5 pb-20 pt-12 sm:px-8 lg:pt-16">
    <p class="type-hand text-xl text-green">— Work</p>
    <div class="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end" v-reveal>
      <div class="max-w-2xl">
        <h1 class="type-title display-title" data-shadow="Selected work." v-hatch>Selected work.</h1>
        <p class="type-body mt-4 max-w-xl text-ink/70">
          A small collection of full-stack web, mobile, and tooling projects. Each panel opens the actual
          README from its GitHub repository.
        </p>
      </div>
      <p class="type-mono max-w-[220px] text-muted sm:text-right">
        click a panel to expand /<br />readme fetched live
      </p>
    </div>

    <div class="mt-10 grid gap-5 lg:grid-cols-2" v-reveal>
      <article
        v-for="project in projects"
        :key="project.repo"
        class="sheet-card flex h-full flex-col transition-colors"
        :class="expanded === project.repo ? 'is-open' : ''"
        v-tilt="3"
      >
        <button
          type="button"
          class="group block w-full text-left"
          :aria-expanded="expanded === project.repo"
          @click="toggle(project)"
        >
          <div class="relative aspect-[2/1] overflow-hidden border-b border-line bg-[#ece8dd]">
            <img
              :src="project.cover"
              :alt="`${project.name} repository preview`"
              class="h-full w-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <span class="type-mono absolute left-3 top-3 border border-ink/20 bg-sheet/90 px-2 py-1">panel {{ project.id }}</span>
          </div>
          <div class="flex flex-1 flex-col p-5 sm:p-6">
            <span class="type-mono inline-block self-start border border-line bg-paper px-2 py-1 text-green">{{ project.language }}</span>
            <h2 class="mt-3 text-2xl font-semibold tracking-tight">{{ project.name }}</h2>
            <p class="type-sub mt-2 text-ink/70">{{ project.description }}</p>
          </div>
        </button>

        <div v-if="expanded === project.repo" class="border-t border-line p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="type-hand text-xl text-green">README from repo</p>
            <a :href="repoUrl(project.repo)" target="_blank" rel="noreferrer" class="btn btn-outline">
              Open repo ↗
            </a>
          </div>
          <p v-if="pending[project.repo]" class="type-sub mt-4 text-muted">loading readme...</p>
          <p v-else-if="errors[project.repo]" class="type-sub mt-4 text-muted">{{ errors[project.repo] }}</p>
          <div
            v-else
            class="readme type-sub mt-4 max-h-[440px] overflow-y-auto border border-line bg-paper p-4 sm:p-5"
            v-html="readmes[project.repo]"
          ></div>
        </div>
      </article>
    </div>

    <section class="mt-20 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between" v-reveal>
      <p class="type-body max-w-xl text-ink/70">
        More experiments and smaller builds live on GitHub.
      </p>
      <a class="btn btn-dark shrink-0" href="https://github.com/Nabilnaufal" target="_blank" rel="noreferrer">
        Visit GitHub ↗
      </a>
    </section>
  </section>
</template>
