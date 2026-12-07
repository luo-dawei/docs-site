<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { TAGS, type Syllable, type Word } from './words'
import Syllables from './Syllables.vue'
import SpeakerIcon from './SpeakerIcon.vue'
import { addWord, allWords, exportData, importData, load, removeWord, resetProgress, speak, statusOf, stats, type Status } from './store'

const ready = ref(false)
const keyword = ref('')
const tag = ref<string>('全部')
const status = ref<Status | '全部'>('全部')
const showAdd = ref(false)
const form = reactive({ word: '', sy: '', zh: '', ipa: '', meaning: '', sentence: '', sentenceZh: '' })
const error = ref('')
const notice = ref('')

const tagOptions = computed(() => ['全部', '我的', ...TAGS])
const statusText: Record<Status, string> = { new: '未学', learning: '学习中', mastered: '已掌握' }

const filtered = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  return allWords.value.filter((w) => {
    if (tag.value !== '全部' && w.tag !== tag.value) return false
    if (status.value !== '全部' && statusOf(w) !== status.value) return false
    if (k && !w.word.toLowerCase().includes(k) && !w.meaning.includes(k)) return false
    return true
  })
})

function submit() {
  error.value = ''
  if (!form.meaning.trim()) {
    error.value = '请填中文意思'
    return
  }
  const sy = parseSyllables(form.sy, form.word)
  if (sy === false) {
    error.value = '音节拼起来要和单词一致，如 em-\'bed-ding'
    return
  }
  const zh = form.zh.trim().replace(/[｜·\s]+/g, '|')
  if (zh && (!sy || zh.split('|').length !== sy.length)) {
    error.value = '中文读音要先填拆音节，并且段数和音节一样多'
    return
  }
  const err = addWord({ word: form.word, sy, zh: zh || undefined, ipa: form.ipa.trim(), meaning: form.meaning.trim(), sentence: form.sentence.trim(), sentenceZh: form.sentenceZh.trim() || undefined, tag: '我的' })
  if (err) {
    error.value = err
    return
  }
  flash(`已添加「${form.word.trim()}」`)
  Object.assign(form, { word: '', sy: '', zh: '', ipa: '', meaning: '', sentence: '', sentenceZh: '' })
}

// 「em-'bed-ding」→ 音节数组；重读音节前加 ' 或 ˈ。不填返回 undefined，拼不回单词返回 false。
function parseSyllables(raw: string, word: string): Syllable[] | undefined | false {
  const text = raw.trim()
  if (!text) return undefined
  const parts = text.split(/[-·.\s]+/).filter(Boolean)
  const sy: Syllable[] = parts.map((p) => {
    const stressed = /^['ˈ’]/.test(p)
    const t = p.replace(/^['ˈ’]/, '')
    return stressed ? [t, '', 1] : [t, '']
  })
  const joined = sy.map((x) => x[0]).join('').toLowerCase()
  return joined === word.trim().toLowerCase().replace(/[-\s]/g, '') ? sy : false
}

function remove(w: Word) {
  if (confirm(`删除「${w.word}」和它的学习记录？`)) removeWord(w)
}

function flash(msg: string) {
  notice.value = msg
  setTimeout(() => (notice.value = ''), 2500)
}

function download() {
  const blob = new Blob([exportData()], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `english-backup-${new Date().toLocaleDateString('sv')}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

function upload(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  file.text().then((text) => {
    try {
      importData(text)
      flash('已恢复备份')
    } catch (err) {
      flash('导入失败：' + (err as Error).message)
    }
  })
  ;(e.target as HTMLInputElement).value = ''
}

function reset() {
  if (confirm('清空所有学习进度？自己添加的词会保留。')) {
    resetProgress()
    flash('进度已清空')
  }
}

onMounted(() => {
  load()
  ready.value = true
})
</script>

<template>
  <div v-if="ready" class="list">
    <div class="summary">
      共 <b>{{ stats.total }}</b> 个词 · 已掌握 <b>{{ stats.mastered }}</b> · 学习中 <b>{{ stats.learning }}</b> · 未学 <b>{{ stats.fresh }}</b>
    </div>

    <div class="toolbar">
      <input v-model="keyword" class="search" placeholder="搜索单词或中文" />
      <button class="add-toggle" @click="showAdd = !showAdd">{{ showAdd ? '收起' : '＋ 添加生词' }}</button>
    </div>

    <form v-if="showAdd" class="add" @submit.prevent="submit">
      <div class="grid">
        <input v-model="form.word" placeholder="单词 *" required />
        <input v-model="form.sy" placeholder="拆音节，重读前加 '，如 em-'bed-ding" />
      </div>
      <div class="grid">
        <input v-model="form.ipa" placeholder="音标，如 /ɪmˈbedɪŋ/" />
        <input v-model="form.zh" placeholder="中文读音，按音节用 | 分开，如 因姆|贝得|丁" />
      </div>
      <input v-model="form.meaning" placeholder="中文意思 *" required />
      <input v-model="form.sentence" placeholder="在哪句话里看到的（例句）" />
      <input v-model="form.sentenceZh" placeholder="例句的中文意思" />
      <div class="row">
        <span class="err">{{ error }}</span>
        <button type="submit" class="primary">添加</button>
      </div>
    </form>

    <div class="filters">
      <button v-for="t in tagOptions" :key="t" :class="{ on: tag === t }" @click="tag = t">{{ t }}</button>
      <span class="sep" />
      <button v-for="s in (['全部', 'new', 'learning', 'mastered'] as const)" :key="s" :class="{ on: status === s }" @click="status = s">
        {{ s === '全部' ? '全部状态' : statusText[s] }}
      </button>
    </div>

    <div v-if="!filtered.length" class="none">没有符合条件的词</div>
    <ul class="words">
      <li v-for="w in filtered" :key="w.word">
        <button class="speak" title="朗读" @click="speak(w.word)"><SpeakerIcon /></button>
        <div class="main">
          <div class="top">
            <span class="w"><Syllables :word="w" /></span>
            <span class="ipa">{{ w.ipa }}</span>
            <span v-if="w.zh" class="zh">≈ {{ w.zh.split('|').join(' ') }}</span>
          </div>
          <div class="m">{{ w.meaning }}</div>
          <div v-if="w.sentence" class="s">{{ w.sentence }}</div>
          <div v-if="w.sentenceZh" class="s-zh">{{ w.sentenceZh }}</div>
        </div>
        <div class="side">
          <span class="st" :class="statusOf(w)">{{ statusText[statusOf(w)] }}</span>
          <button v-if="w.custom" class="del" title="删除" @click="remove(w)">删除</button>
        </div>
      </li>
    </ul>

    <div class="backup">
      <span>进度只存在这个浏览器里，换电脑前先导出：</span>
      <button @click="download">导出备份</button>
      <label class="file">导入备份<input type="file" accept="application/json" @change="upload" /></label>
      <button class="danger" @click="reset">清空进度</button>
    </div>

    <div v-if="notice" class="toast">{{ notice }}</div>
  </div>
</template>

<style scoped>
.list {
  margin-top: 16px;
  --vp-c-brand-1: var(--vp-c-green-1);
  --vp-c-brand-2: var(--vp-c-green-2);
  --vp-c-brand-soft: var(--vp-c-green-soft);
}
.summary { font-size: 14px; color: var(--vp-c-text-2); margin-bottom: 14px; }
.summary b { color: var(--vp-c-text-1); }

input { width: 100%; padding: 9px 12px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); font-size: 14px; transition: border-color .2s; }
input:focus { outline: none; border-color: var(--vp-c-brand-1); }

.toolbar { display: flex; gap: 10px; }
.search { flex: 1; }
.add-toggle, .primary { white-space: nowrap; padding: 0 16px; border-radius: 10px; font-size: 14px; font-weight: 600; background: var(--vp-c-brand-1); color: var(--vp-c-white); cursor: pointer; }
.add-toggle:hover, .primary:hover { background: var(--vp-c-brand-2); }

.add { margin-top: 12px; padding: 16px; border-radius: 14px; background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 10px; }
.add .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.add .row { display: flex; justify-content: space-between; align-items: center; }
.add .primary { padding: 8px 20px; }
.err { color: var(--vp-c-danger-1); font-size: 13px; }

.filters { display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0 8px; align-items: center; }
.filters button { font-size: 13px; padding: 3px 12px; border-radius: 999px; background: var(--vp-c-default-soft); color: var(--vp-c-text-2); cursor: pointer; }
.filters button.on { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 600; }
.sep { width: 1px; height: 16px; background: var(--vp-c-divider); margin: 0 6px; }

.words { list-style: none; padding: 0; margin: 0; }
.words li { display: flex; gap: 12px; align-items: flex-start; padding: 14px 4px; border-bottom: 1px solid var(--vp-c-divider); margin: 0; }
.speak { flex: none; width: 34px; height: 34px; border-radius: 999px; background: var(--vp-c-default-soft); cursor: pointer; font-size: 16px; color: var(--vp-c-brand-1); display: inline-flex; align-items: center; justify-content: center; }
.speak:hover { background: var(--vp-c-default-2); }
.main { flex: 1; min-width: 0; }
.top { display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; }
.w { font-size: 17px; font-weight: 700; color: var(--vp-c-text-1); }
.ipa { font-size: 13px; color: var(--vp-c-brand-1); }
.zh { font-size: 13px; color: var(--vp-c-text-3); }
.m { font-size: 14px; color: var(--vp-c-text-1); margin-top: 2px; }
.s-zh { font-size: 12px; color: var(--vp-c-text-3); margin-top: 2px; }
.s { font-size: 13px; color: var(--vp-c-text-3); margin-top: 4px; font-style: italic; }
.side { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.st { font-size: 12px; padding: 2px 10px; border-radius: 999px; }
.st.new { background: var(--vp-c-default-soft); color: var(--vp-c-text-3); }
.st.learning { background: var(--vp-c-warning-soft); color: var(--vp-c-warning-1); }
.st.mastered { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.del { font-size: 12px; color: var(--vp-c-text-3); cursor: pointer; }
.del:hover { color: var(--vp-c-danger-1); }
.none { text-align: center; padding: 32px 0; color: var(--vp-c-text-3); }

.backup { margin-top: 28px; padding-top: 16px; border-top: 1px dashed var(--vp-c-divider); display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 13px; color: var(--vp-c-text-3); }
.backup button, .backup .file { font-size: 13px; padding: 4px 12px; border-radius: 8px; background: var(--vp-c-default-soft); color: var(--vp-c-text-2); cursor: pointer; }
.backup .file input { display: none; }
.backup .danger:hover { color: var(--vp-c-danger-1); }

.toast { position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%); padding: 10px 20px; border-radius: 10px; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 14px; z-index: 100; }

@media (max-width: 640px) {
  .add .grid { grid-template-columns: 1fr; }
}
</style>
