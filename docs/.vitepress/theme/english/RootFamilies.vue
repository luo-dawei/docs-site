<script setup lang="ts">
// 词根家族页：按词根列出同族词，可按旅游 / 工作筛选、搜索、点读；点「加入生词」才进每日复习。
import { computed, nextTick, onMounted, ref } from 'vue'
import { families, familySize, type RootFamily, type RootWord, type Scene } from './roots'
import { addWord, allWords, idOf, load, speak } from './store'
import SpeakerIcon from './SpeakerIcon.vue'

const SCENES = ['全部', '旅游', '工作'] as const

const ready = ref(false)
const scene = ref<(typeof SCENES)[number]>('全部')
const keyword = ref('')

const total = families.reduce((n, f) => n + familySize(f), 0)

// 已在生词本里的词：true = 自己加的，false = 内置词表
const deck = computed(() => {
  const m = new Map<string, boolean>()
  for (const w of allWords.value) m.set(idOf(w), !!w.custom)
  return m
})

function scenesOf(f: RootFamily): Scene[] {
  const s = new Set<Scene>()
  for (const g of f.groups) for (const w of g.words) for (const x of w.scenes) s.add(x)
  return (['旅游', '工作'] as Scene[]).filter((x) => s.has(x))
}

const shown = computed<RootFamily[]>(() => {
  const k = keyword.value.trim().toLowerCase()
  return families
    .map((f) => {
      const rootHit = !!k && (f.label.toLowerCase().includes(k) || f.meaning.includes(k))
      const groups = f.groups
        .map((g) => ({
          ...g,
          words: g.words.filter((w) => {
            if (scene.value !== '全部' && !w.scenes.includes(scene.value)) return false
            if (!k || rootHit) return true
            return w.word.includes(k) || w.meaning.includes(k)
          }),
        }))
        .filter((g) => g.words.length)
      return { ...f, groups }
    })
    .filter((f) => f.groups.length)
})

const shownCount = computed(() => shown.value.reduce((n, f) => n + familySize(f), 0))

const stressAt = (w: RootWord) => w.sy.findIndex((s) => s[2])
const glossed = (w: RootWord) => w.parts.filter((p) => p.gloss)

function add(w: RootWord) {
  addWord({
    word: w.word,
    ipa: w.ipa,
    meaning: w.meaning,
    sentence: w.example,
    sentenceZh: w.exampleZh,
    sy: w.sy,
    zh: w.zh,
    tag: '我的',
  })
}

onMounted(async () => {
  load()
  ready.value = true
  await nextTick()
  const id = decodeURIComponent(location.hash.slice(1))
  if (id) document.getElementById(id)?.scrollIntoView()
})
</script>

<template>
  <div v-if="ready" class="roots">
    <div class="bar">
      <input v-model="keyword" class="search" placeholder="搜单词、词根或中文" />
      <div class="scenes">
        <button v-for="s in SCENES" :key="s" type="button" :class="{ on: scene === s }" @click="scene = s">{{ s }}</button>
      </div>
    </div>

    <div class="summary">
      {{ shown.length }} 个词根 · {{ shownCount }} 个词
      <span v-if="shownCount !== total">（共 {{ families.length }} 个词根、{{ total }} 个词）</span>
    </div>

    <nav class="index">
      <a v-for="f in shown" :key="f.id" :href="'#root-' + f.id" class="ix"><b>{{ f.label }}</b>{{ f.short }}</a>
    </nav>

    <div v-if="!shown.length" class="none">没有符合条件的词</div>

    <section v-for="f in shown" :id="'root-' + f.id" :key="f.id" class="fam">
      <header class="fh">
        <span class="root">{{ f.label }}</span>
        <span class="fm">{{ f.meaning }}</span>
        <span class="tags"><span v-for="s in scenesOf(f)" :key="s" class="sc">{{ s }}</span></span>
      </header>
      <p class="hook">{{ f.hook }}</p>

      <template v-for="(g, gi) in f.groups" :key="gi">
        <div v-if="g.title" class="gt">{{ g.title }}</div>
        <div class="grid">
          <article v-for="w in g.words" :key="w.word" class="wc">
            <div class="wtop">
              <button type="button" class="word" title="朗读" @click="speak(w.word)">
                <span v-for="(p, i) in w.parts" :key="i" :class="p.root ? 'rt' : 'af'">{{ p.text }}</span>
                <SpeakerIcon class="ic" />
              </button>
              <span v-if="deck.has(w.word)" class="added">{{ deck.get(w.word) ? '已加入' : '已在词表' }}</span>
              <button v-else type="button" class="add" @click="add(w)">加入生词</button>
            </div>

            <div class="formula">
              <template v-for="(p, i) in glossed(w)" :key="i">
                <span v-if="i" class="plus">+</span>
                <span class="fp"><span :class="p.root ? 'rt' : 'af'">{{ p.text }}</span>{{ p.gloss }}</span>
              </template>
              <span class="arrow">→</span>
              <span class="mean">{{ w.meaning }}</span>
            </div>

            <div class="pron">
              <span class="ipa">{{ w.ipa }}</span>
              <span class="zh">
                <template v-for="(z, i) in w.zh.split('|')" :key="i"
                  ><span v-if="i" class="dash">-</span><b v-if="i === stressAt(w)">{{ z }}</b><template v-else>{{ z }}</template></template
                >
              </span>
            </div>

            <div class="ex">
              <button type="button" class="exbtn" title="朗读例句" @click="speak(w.example, 0.85)"><SpeakerIcon /></button>
              <span class="en">{{ w.example }}</span>
              <span class="exzh">{{ w.exampleZh }}</span>
            </div>

            <div v-if="w.note" class="note">{{ w.note }}</div>
          </article>
        </div>
      </template>

      <p v-if="f.tip" class="tip">{{ f.tip }}</p>
    </section>
  </div>
</template>

<style scoped>
.roots {
  margin-top: 16px;
  /* 英语模块用绿色作主题色 */
  --vp-c-brand-1: var(--vp-c-green-1);
  --vp-c-brand-2: var(--vp-c-green-2);
  --vp-c-brand-soft: var(--vp-c-green-soft);
}

.bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.search { flex: 1; min-width: 200px; padding: 9px 12px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); font-size: 14px; transition: border-color .2s; }
.search:focus { outline: none; border-color: var(--vp-c-brand-1); }
.scenes { display: flex; gap: 6px; }
.scenes button { font-size: 14px; padding: 6px 14px; border-radius: 999px; background: var(--vp-c-default-soft); color: var(--vp-c-text-2); cursor: pointer; }
.scenes button.on { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 600; }

.summary { margin: 12px 0 8px; font-size: 13px; color: var(--vp-c-text-3); }
.index { display: flex; flex-wrap: wrap; gap: 6px; }
.ix { display: inline-flex; align-items: baseline; gap: 5px; padding: 3px 10px; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); font-size: 13px; font-weight: 400; color: var(--vp-c-text-2); text-decoration: none; transition: border-color .2s; }
.ix:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-text-1); }
.ix b { color: var(--vp-c-brand-1); font-weight: 700; }
.none { text-align: center; padding: 40px 0; color: var(--vp-c-text-3); }

.fam { margin-top: 24px; padding: 20px; border-radius: 16px; background: var(--vp-c-bg-soft); scroll-margin-top: calc(var(--vp-nav-height) + 16px); }
.fh { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px; }
.root { font-size: 26px; font-weight: 800; letter-spacing: .3px; color: var(--vp-c-brand-1); }
.fm { font-size: 16px; font-weight: 600; color: var(--vp-c-text-1); }
.tags { display: inline-flex; gap: 6px; margin-left: auto; }
.sc { font-size: 12px; padding: 2px 10px; border-radius: 999px; background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.hook { margin: 8px 0 4px; font-size: 14px; line-height: 1.7; color: var(--vp-c-text-2); }
.gt { margin-top: 16px; font-size: 14px; font-weight: 700; color: var(--vp-c-text-1); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 12px; margin-top: 12px; }
.wc { display: flex; flex-direction: column; gap: 7px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); }
.wtop { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.word { display: inline-flex; align-items: center; padding: 0; font-size: 20px; font-weight: 600; color: var(--vp-c-text-1); background: none; cursor: pointer; }
.word .rt { color: var(--vp-c-brand-1); font-weight: 800; }
.word .af { color: var(--vp-c-text-2); }
.word .ic { margin-left: 6px; font-size: 14px; color: var(--vp-c-brand-1); opacity: .7; }
.add { flex: none; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--vp-c-brand-1); font-size: 12px; color: var(--vp-c-brand-1); cursor: pointer; transition: background .2s; }
.add:hover { background: var(--vp-c-brand-soft); }
.added { flex: none; font-size: 12px; color: var(--vp-c-text-3); }

.formula { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px; font-size: 13px; color: var(--vp-c-text-2); }
.fp .rt { margin-right: 3px; font-weight: 700; color: var(--vp-c-brand-1); }
.fp .af { margin-right: 3px; font-weight: 600; color: var(--vp-c-text-1); }
.plus, .arrow { color: var(--vp-c-text-3); }
.mean { font-weight: 600; color: var(--vp-c-text-1); }

.pron { font-size: 13px; }
.ipa { margin-right: 8px; color: var(--vp-c-brand-1); }
.zh { color: var(--vp-c-text-2); }
.zh b { color: var(--vp-c-brand-1); }
.dash { margin: 0 1px; color: var(--vp-c-text-3); }

.ex { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; }
.exbtn { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 999px; font-size: 12px; color: var(--vp-c-brand-1); background: var(--vp-c-default-soft); cursor: pointer; }
.en { font-style: italic; color: var(--vp-c-text-1); }
.exzh { color: var(--vp-c-text-3); }

.note { padding: 4px 8px; border-left: 2px solid var(--vp-c-warning-1); border-radius: 0 6px 6px 0; background: var(--vp-c-warning-soft); font-size: 12px; line-height: 1.6; color: var(--vp-c-text-2); }
.tip { margin: 16px 0 0; padding: 10px 14px; border-radius: 10px; background: var(--vp-c-brand-soft); font-size: 13px; line-height: 1.7; color: var(--vp-c-text-1); }

@media (max-width: 640px) {
  .fam { padding: 16px 12px; }
  .tags { margin-left: 0; }
}
</style>
