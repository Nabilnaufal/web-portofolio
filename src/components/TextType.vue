<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { gsap } from 'gsap';

const props = defineProps({
  text: { type: [String, Array], required: true },
  as: { type: String, default: 'div' },
  typingSpeed: { type: Number, default: 50 },
  initialDelay: { type: Number, default: 0 },
  pauseDuration: { type: Number, default: 2000 },
  deletingSpeed: { type: Number, default: 30 },
  loop: { type: Boolean, default: true },
  className: { type: String, default: '' },
  showCursor: { type: Boolean, default: true },
  hideCursorWhileTyping: { type: Boolean, default: false },
  cursorCharacter: { type: String, default: '|' },
  cursorBlinkDuration: { type: Number, default: 0.5 },
  cursorClassName: { type: String, default: '' },
  textColors: { type: Array, default: () => [] },
  variableSpeed: { type: Object, default: undefined },
  startOnVisible: { type: Boolean, default: false },
  reverseMode: { type: Boolean, default: false },
});

const displayedText = ref('');
const currentCharIndex = ref(0);
const isDeleting = ref(false);
const currentTextIndex = ref(0);
const isVisible = ref(!props.startOnVisible);
const containerRef = ref(null);
const cursorRef = ref(null);
const textArray = computed(() => (Array.isArray(props.text) ? props.text : [props.text]));
let timeout = null;
let observer = null;

const clearTimer = () => {
  if (timeout) {
    clearTimeout(timeout);
    timeout = null;
  }
};

const getSpeed = () => {
  if (!props.variableSpeed) return props.typingSpeed;
  return Math.random() * (props.variableSpeed.max - props.variableSpeed.min) + props.variableSpeed.min;
};

const tick = () => {
  if (!isVisible.value) return;
  const sourceText = textArray.value[currentTextIndex.value] || '';
  const currentText = props.reverseMode ? [...sourceText].reverse().join('') : sourceText;

  if (isDeleting.value) {
    if (displayedText.value.length === 0) {
      isDeleting.value = false;
      if (currentTextIndex.value === textArray.value.length - 1 && !props.loop) return;
      currentTextIndex.value = (currentTextIndex.value + 1) % textArray.value.length;
      currentCharIndex.value = 0;
      timeout = setTimeout(tick, props.pauseDuration);
      return;
    }
    displayedText.value = displayedText.value.slice(0, -1);
    timeout = setTimeout(tick, props.deletingSpeed);
    return;
  }

  if (currentCharIndex.value < currentText.length) {
    displayedText.value += currentText[currentCharIndex.value];
    currentCharIndex.value += 1;
    timeout = setTimeout(tick, getSpeed());
    return;
  }

  if (textArray.value.length > 1 || props.loop) {
    timeout = setTimeout(() => {
      isDeleting.value = true;
      tick();
    }, props.pauseDuration);
  }
};

watch(isVisible, (visible) => {
  if (visible && !timeout) timeout = setTimeout(tick, props.initialDelay);
}, { immediate: true });

onMounted(() => {
  if (props.showCursor && cursorRef.value) {
    gsap.set(cursorRef.value, { opacity: 1 });
    gsap.to(cursorRef.value, {
      opacity: 0,
      duration: props.cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut',
    });
  }

  if (props.startOnVisible && containerRef.value) {
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) isVisible.value = true;
    }, { threshold: 0.1 });
    observer.observe(containerRef.value);
  }
});

onBeforeUnmount(() => {
  clearTimer();
  observer?.disconnect();
  if (cursorRef.value) gsap.killTweensOf(cursorRef.value);
});
</script>

<template>
  <component :is="as" ref="containerRef" :class="`inline-block whitespace-pre-wrap tracking-tight ${className}`">
    <span class="inline" :style="{ color: textColors.length ? textColors[currentTextIndex % textColors.length] : undefined }">{{ displayedText }}</span><span v-if="showCursor" ref="cursorRef" :class="`ml-1 inline-block ${hideCursorWhileTyping && (currentCharIndex < textArray[currentTextIndex].length || isDeleting) ? 'hidden' : ''} ${cursorClassName}`">{{ cursorCharacter }}</span>
  </component>
</template>
