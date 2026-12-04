<script setup>
import { nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const command = ref('');
const commandOutput = ref('type “help” to see available commands.');
function runCommand() {
  const input = command.value.trim().toLowerCase();
  const responses = { help: 'available: about · stack · work · contact · clear', about: 'Naufal Nabil — backend & mobile developer. building calm, fast, useful products.', stack: 'Go · Node.js · Laravel · Flutter · Vue · PostgreSQL · Firebase', work: '3 projects loaded. opening /work...', contact: 'email → hello@naufalnabil.dev · github → github.com/naufalnabil', clear: '' };
  commandOutput.value = responses[input] ?? `command not found: ${input || '…'}. type “help”.`;
  command.value = '';
  if (input === 'about') router.push('/home');
  if (input === 'work') router.push('/work');
  if (input === 'contact') router.push('/contact');
  nextTick(() => document.getElementById('command-input')?.focus());
}
</script>

<template>
  <section class="page-view border-b border-line px-5 py-8 sm:px-8 lg:px-12 lg:py-10"><div class="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[.2em] text-paper/35"><span>session_01 / stack.json</span><span>read-only · node_026</span></div><div class="grid gap-3 lg:grid-cols-[1.15fr_.85fr]"><div class="terminal-pane"><div class="terminal-bar"><span>TOOLKIT / RUNTIME</span><span>04 MODULES</span></div><div class="grid gap-3 p-5 sm:grid-cols-2 sm:p-7"><div class="border border-line p-4 text-[11px] uppercase"><p class="mb-4 text-paper/35">backend</p><p>Go / Node.js</p><p>Laravel / REST</p><p>Auth / Queues</p></div><div class="border border-line p-4 text-[11px] uppercase"><p class="mb-4 text-paper/35">mobile</p><p>Flutter / Dart</p><p>Firebase / FCM</p><p>Offline first</p></div><div class="border border-line p-4 text-[11px] uppercase"><p class="mb-4 text-paper/35">data</p><p>PostgreSQL</p><p>MySQL / Redis</p><p>Query design</p></div><div class="border border-line p-4 text-[11px] uppercase"><p class="mb-4 text-paper/35">workflow</p><p>Docker / Git</p><p>CI / CD</p><p>Product thinking</p></div></div></div><div class="terminal-pane"><div class="terminal-bar"><span>QUICK_TERMINAL</span><span>INPUT READY</span></div><div class="p-4 text-xs leading-7 sm:p-5"><p class="text-paper/35">naufal@local:~/stack$ <span class="text-paper/70">{{ command || 'help' }}</span></p><p class="mt-3 min-h-14 text-paper/80">{{ commandOutput }}</p><form class="mt-3 flex items-center gap-2 border-t border-line pt-3" @submit.prevent="runCommand"><span class="text-paper">›</span><input id="command-input" v-model="command" aria-label="Terminal command" class="min-w-0 flex-1 bg-transparent text-paper outline-none placeholder:text-paper/25" placeholder="type a command..." /></form></div></div></div></section>
</template>
