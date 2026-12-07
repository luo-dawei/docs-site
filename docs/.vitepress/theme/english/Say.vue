<script setup lang="ts">
// 文章里的例词：点一下读出来。用法：<Say>cat</Say>
import { ref } from 'vue'
import { speak } from './store'
import SpeakerIcon from './SpeakerIcon.vue'

const el = ref<HTMLElement>()
const play = () => el.value && speak(el.value.innerText.trim(), 0.8)
</script>

<template>
  <button class="say" type="button" title="点击朗读" @click="play">
    <span ref="el"><slot /></span><SpeakerIcon class="ic" />
  </button>
</template>

<style scoped>
.say {
  display: inline-flex; align-items: center; gap: 3px; padding: 0 6px; margin: 1px 0; border-radius: 6px;
  font: inherit; color: var(--vp-c-green-1); background: var(--vp-c-green-soft); cursor: pointer; line-height: 1.6;
  transition: filter .15s;
}
.say:hover { filter: brightness(.95); }
.ic { font-size: .8em; opacity: .7; }
.say :deep(b) { text-decoration: underline; text-underline-offset: 2px; }
</style>
