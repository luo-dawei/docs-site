<script setup lang="ts">
// 单词连着显示：元音上色、词尾不发音的 e 变灰、重读音节加粗加下划线。
import { computed } from 'vue'
import type { Word } from './words'

const props = defineProps<{ word: Word }>()

type Piece = { ch: string; kind: 'vowel' | 'silent' | 'cons' }

const VOWELS = 'aeiou'

function letters(text: string): Piece[] {
  const t = text.toLowerCase()
  const hasOtherVowel = (i: number) => [...t].some((c, j) => j !== i && VOWELS.includes(c))
  return [...text].map((ch, i) => {
    const c = t[i]
    const last = i === t.length - 1
    // 词尾 e：前面是辅音、本音节另有元音（cache、trade、ence），或者是辅音 + le（ble、tle）
    if (c === 'e' && last && i > 0 && !VOWELS.includes(t[i - 1]) && (hasOtherVowel(i) || t.endsWith('le'))) {
      return { ch, kind: 'silent' }
    }
    if (VOWELS.includes(c) || (c === 'y' && i > 0)) return { ch, kind: 'vowel' }
    return { ch, kind: 'cons' }
  })
}

const syllables = computed(() => {
  const sy = props.word.sy
  if (sy?.length) return sy.map(([text, , stressed]) => ({ text, stressed: !!stressed, pieces: letters(text) }))
  return [{ text: props.word.word, stressed: false, pieces: letters(props.word.word) }]
})
</script>

<template>
  <span class="syl">
    <template v-for="(s, i) in syllables" :key="i">
      <span class="part" :class="{ stressed: s.stressed }">
        <span v-for="(p, j) in s.pieces" :key="j" :class="p.kind">{{ p.ch }}</span>
      </span>
    </template>
  </span>
</template>

<style scoped>
.syl { white-space: nowrap; }
.part { font-weight: 500; }
.part.stressed { font-weight: 800; text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .18em; }
.vowel { color: var(--vp-c-brand-1); }
.silent { color: var(--vp-c-text-3); opacity: .55; }
</style>
