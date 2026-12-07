<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { Word } from './words'
import Syllables from './Syllables.vue'
import SpeakerIcon from './SpeakerIcon.vue'
import { buildQueue, grade, highlight, load, progressOf, speak, stats, type Grade } from './store'

const ready = ref(false)
const queue = ref<Word[]>([])
const flipped = ref(false)
const done = ref(0)
const startTotal = ref(0)

const current = computed(() => queue.value[0])
const percent = computed(() => (startTotal.value ? Math.round((done.value / startTotal.value) * 100) : 0))
const isNew = computed(() => current.value && !progressOf(current.value))

function start(extraNew = 0) {
  queue.value = buildQueue(extraNew)
  startTotal.value = queue.value.length
  done.value = 0
  flipped.value = false
}

function flip() {
  if (!current.value) return
  flipped.value = !flipped.value
  if (flipped.value) speak(current.value.word)
}

function answer(g: Grade) {
  const w = current.value
  if (!w || !flipped.value) return
  grade(w, g)
  queue.value.shift()
  if (g === 'again') {
    // 答错的词放到几张之后再出一次
    queue.value.splice(Math.min(3, queue.value.length), 0, w)
  } else {
    done.value++
  }
  flipped.value = false
}

function onKey(e: KeyboardEvent) {
  const t = e.target as HTMLElement
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return
  if (e.code === 'Space' || e.key === 'Enter') {
    e.preventDefault()
    flip()
  } else if (e.key === '1') answer('again')
  else if (e.key === '2') answer('hard')
  else if (e.key === '3') answer('good')
  else if (e.key.toLowerCase() === 'p' && current.value) speak(current.value.word)
  else if (e.key.toLowerCase() === 's' && current.value) speak(current.value.word, 0.45)
}

onMounted(() => {
  load()
  start()
  ready.value = true
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div v-if="ready" class="review">
    <div class="chips">
      <span class="chip">待复习 <b>{{ stats.due }}</b></span>
      <span class="chip">学习中 <b>{{ stats.learning }}</b></span>
      <span class="chip ok">已掌握 <b>{{ stats.mastered }}</b></span>
      <span class="chip muted">未学 <b>{{ stats.fresh }}</b></span>
    </div>

    <template v-if="current">
      <div class="bar"><div class="fill" :style="{ width: percent + '%' }" /></div>
      <div class="count">{{ done }} / {{ startTotal }}</div>

      <div class="scene" @click="flip">
        <div class="card" :class="{ flipped }">
          <div class="face front">
            <span v-if="isNew" class="badge">新词</span>
            <div class="legend">
              <span><i class="sw vowel" />元音</span>
              <span><i class="sw stress" />重读</span>
              <span><i class="sw silent" />不发音</span>
            </div>
            <div class="word"><Syllables :word="current" /></div>
            <div class="play">
              <button class="pbtn" title="朗读（P）" @click.stop="speak(current.word)"><SpeakerIcon />朗读</button>
              <button class="pbtn" title="慢速（S）" @click.stop="speak(current.word, 0.45)"><SpeakerIcon />慢速</button>
            </div>
            <div class="hint">先按音节自己读一遍，再点卡片或按空格翻面</div>
          </div>
          <div class="face back">
            <span class="tag">{{ current.tag }}</span>
            <div v-if="current.sy?.length" class="chips-sy">
              <div v-for="(y, i) in current.sy" :key="i" class="sy" :class="{ on: y[2] }">
                <div class="sy-t"><Syllables :word="{ ...current, word: y[0], sy: [[y[0], y[1], y[2]]] }" /></div>
                <div class="sy-i">{{ y[1] }}</div>
                <div v-if="current.zh" class="sy-z">{{ current.zh.split('|')[i] }}</div>
              </div>
            </div>
            <div v-else class="word sm"><Syllables :word="current" /></div>
            <div class="ipa">
              {{ current.ipa }}
              <button class="speak inline" title="朗读（P）" @click.stop="speak(current.word)"><SpeakerIcon /></button>
              <button class="speak inline slow" title="慢速（S）" @click.stop="speak(current.word, 0.45)">慢</button>
            </div>
            <div class="meaning">{{ current.meaning }}</div>
            <div v-if="current.sentence" class="sentence">
              <span v-html="highlight(current.sentence, current.word)" />
              <button class="speak inline" title="读例句" @click.stop="speak(current.sentence, 0.85)"><SpeakerIcon /></button>
            </div>
            <div v-if="current.sentenceZh" class="sentence-zh">{{ current.sentenceZh }}</div>
          </div>
        </div>
      </div>

      <div class="actions" :class="{ hidden: !flipped }">
        <button class="btn again" @click="answer('again')">不认识<kbd>1</kbd></button>
        <button class="btn hard" @click="answer('hard')">模糊<kbd>2</kbd></button>
        <button class="btn good" @click="answer('good')">认识<kbd>3</kbd></button>
      </div>
      <div class="keys">空格 翻面 · 1 / 2 / 3 评分 · P 朗读 · S 慢速</div>

      <a class="rules-link" href="/english/syllables">不会拆、不知道重读在哪？看「拆音节与重读」→</a>
    </template>

    <div v-else class="empty">
      <div class="big">🎉</div>
      <p v-if="startTotal">这一轮 {{ startTotal }} 个词复习完了。</p>
      <p v-else>今天没有要复习的词了。</p>
      <p class="sub">明天再来，到期的词会自动出现。</p>
      <button v-if="stats.fresh" class="btn good" @click="start(10)">再学 10 个新词</button>
    </div>
  </div>
</template>

<style scoped>
.review {
  margin-top: 16px;
  /* 英语模块用绿色作主题色 */
  --vp-c-brand-1: var(--vp-c-green-1);
  --vp-c-brand-2: var(--vp-c-green-2);
  --vp-c-brand-soft: var(--vp-c-green-soft);
}
.chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.chip { font-size: 13px; padding: 4px 12px; border-radius: 999px; background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.chip b { color: var(--vp-c-text-1); margin-left: 2px; }
.chip.ok { background: var(--vp-c-green-soft); }
.chip.muted { opacity: .75; }

.bar { height: 6px; border-radius: 3px; background: var(--vp-c-default-soft); overflow: hidden; }
.fill { height: 100%; background: var(--vp-c-brand-1); transition: width .3s; }
.count { text-align: right; font-size: 12px; color: var(--vp-c-text-3); margin: 4px 0 12px; }

.scene { perspective: 1200px; cursor: pointer; user-select: none; }
.card { position: relative; height: 380px; transition: transform .5s cubic-bezier(.4, .2, .2, 1); transform-style: preserve-3d; }
.card.flipped { transform: rotateY(180deg); }
.face {
  position: absolute; inset: 0; backface-visibility: hidden; border-radius: 20px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 28px;
  background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider);
  box-shadow: 0 10px 30px rgba(0, 0, 0, .06);
}
.back { transform: rotateY(180deg); }
.badge, .tag { position: absolute; top: 16px; left: 16px; font-size: 12px; padding: 2px 10px; border-radius: 999px; }
.badge { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.tag { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.word { font-size: 46px; letter-spacing: .5px; line-height: 1.4; color: var(--vp-c-text-1); }
.word.sm { font-size: 30px; }
.hint { position: absolute; bottom: 20px; font-size: 13px; color: var(--vp-c-text-3); }
.ipa { font-size: 18px; color: var(--vp-c-brand-1); margin: 6px 0 14px; display: flex; align-items: center; gap: 6px; }
.meaning { font-size: 22px; font-weight: 600; color: var(--vp-c-text-1); text-align: center; }
.sentence { margin-top: 18px; max-width: 520px; font-size: 16px; line-height: 1.7; color: var(--vp-c-text-2); text-align: center; }
.sentence-zh { margin-top: 6px; max-width: 520px; font-size: 14px; color: var(--vp-c-text-3); text-align: center; }
.sentence :deep(mark) { background: transparent; color: var(--vp-c-brand-1); font-weight: 600; }

.legend { position: absolute; top: 18px; right: 18px; display: flex; gap: 12px; font-size: 12px; color: var(--vp-c-text-3); }
.legend span { display: inline-flex; align-items: center; gap: 4px; }
.sw { display: inline-block; width: 10px; height: 10px; border-radius: 3px; }
.sw.vowel { background: var(--vp-c-brand-1); }
.sw.stress { height: 3px; width: 12px; border-radius: 1px; background: var(--vp-c-text-1); }
.sw.silent { background: var(--vp-c-text-3); opacity: .5; }
.play { display: flex; gap: 10px; margin-top: 22px; }
.pbtn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 999px; font-size: 14px; color: var(--vp-c-text-1); background: var(--vp-c-default-soft); cursor: pointer; transition: background .2s; }
.pbtn:hover { background: var(--vp-c-default-2); }
.pbtn svg { color: var(--vp-c-brand-1); font-size: 16px; }

.chips-sy { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.sy { min-width: 56px; padding: 6px 12px; border-radius: 12px; background: var(--vp-c-default-soft); text-align: center; }
.sy.on { background: var(--vp-c-brand-soft); box-shadow: inset 0 0 0 1.5px var(--vp-c-brand-1); }
.sy-t { font-size: 24px; color: var(--vp-c-text-1); }
.sy-t :deep(.part.stressed) { text-decoration: none; }
.sy-i { font-size: 13px; color: var(--vp-c-text-2); margin-top: 2px; }
.sy.on .sy-i { color: var(--vp-c-brand-1); font-weight: 600; }
.sy-z { font-size: 14px; color: var(--vp-c-text-3); margin-top: 2px; }
.sy.on .sy-z { color: var(--vp-c-brand-1); font-weight: 700; }

.rules-link { display: block; text-align: center; margin-top: 20px; font-size: 14px; color: var(--vp-c-brand-1); text-decoration: none; }
.rules-link:hover { text-decoration: underline; }

.speak { border: none; display: inline-flex; align-items: center; justify-content: center; color: var(--vp-c-brand-1); background: var(--vp-c-default-soft); border-radius: 999px; width: 44px; height: 44px; font-size: 20px; margin-top: 14px; cursor: pointer; transition: background .2s; }
.speak:hover { background: var(--vp-c-default-2); }
.speak.inline { width: 30px; height: 30px; font-size: 15px; margin: 0 0 0 4px; vertical-align: middle; }
.speak.slow { font-size: 12px; font-weight: 600; }

.actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 20px; transition: opacity .2s; }
.actions.hidden { opacity: 0; pointer-events: none; }
.btn { border-radius: 12px; padding: 12px 0; font-size: 15px; font-weight: 600; cursor: pointer; border: 1px solid transparent; display: flex; align-items: center; justify-content: center; gap: 8px; transition: filter .15s; }
.btn:hover { filter: brightness(.95); }
.btn kbd { font-size: 11px; opacity: .6; font-family: inherit; border: 1px solid currentColor; border-radius: 4px; padding: 0 5px; }
.again { background: var(--vp-c-danger-soft); color: var(--vp-c-danger-1); }
.hard { background: var(--vp-c-warning-soft); color: var(--vp-c-warning-1); }
.good { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.keys { text-align: center; font-size: 12px; color: var(--vp-c-text-3); margin-top: 12px; }

.empty { text-align: center; padding: 48px 0; border: 1px dashed var(--vp-c-divider); border-radius: 20px; }
.empty .big { font-size: 48px; }
.empty p { margin: 8px 0; }
.empty .sub { color: var(--vp-c-text-3); font-size: 14px; }
.empty .btn { display: inline-flex; padding: 10px 24px; margin-top: 12px; }

@media (max-width: 640px) {
  .card { height: 300px; }
  .word { font-size: 36px; }
}
</style>
