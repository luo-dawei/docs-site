// 学习进度：存在浏览器 localStorage，按间隔重复（盒子法）安排下次复习时间。
import { computed, reactive } from 'vue'
import { builtinWords, type Word } from './words'

export interface Progress {
  box: number // 0 = 刚学或答错；越高记得越牢
  due: number // 下次复习时间（毫秒时间戳）
  reps: number
  lapses: number
}

export type Grade = 'again' | 'hard' | 'good'
export type Status = 'new' | 'learning' | 'mastered'

const KEY_PROGRESS = 'ldw-english-progress-v1'
const KEY_CUSTOM = 'ldw-english-custom-v1'
const KEY_DAILY = 'ldw-english-daily-v1'

const DAY = 24 * 60 * 60 * 1000
const INTERVAL_DAYS = [0, 1, 2, 4, 7, 15, 30]
export const MASTERED_BOX = 5
export const DAILY_NEW = 10

const state = reactive({
  loaded: false,
  progress: {} as Record<string, Progress>,
  custom: [] as Word[],
  daily: { date: '', newCount: 0 },
})

const today = () => new Date().toLocaleDateString('sv')
export const idOf = (w: Pick<Word, 'word'>) => w.word.trim().toLowerCase()

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save() {
  localStorage.setItem(KEY_PROGRESS, JSON.stringify(state.progress))
  localStorage.setItem(KEY_CUSTOM, JSON.stringify(state.custom))
  localStorage.setItem(KEY_DAILY, JSON.stringify(state.daily))
}

export function load() {
  if (state.loaded) return
  state.progress = read(KEY_PROGRESS, {})
  state.custom = read(KEY_CUSTOM, [])
  state.daily = read(KEY_DAILY, { date: '', newCount: 0 })
  state.loaded = true
}

function ensureToday() {
  if (state.daily.date !== today()) state.daily = { date: today(), newCount: 0 }
}

export const allWords = computed<Word[]>(() => {
  const own = state.custom.map((w) => ({ ...w, custom: true }))
  const ownIds = new Set(own.map(idOf))
  return [...own, ...builtinWords.filter((w) => !ownIds.has(idOf(w)))]
})

export function statusOf(w: Word): Status {
  const p = state.progress[idOf(w)]
  if (!p) return 'new'
  return p.box >= MASTERED_BOX ? 'mastered' : 'learning'
}

export function progressOf(w: Word): Progress | undefined {
  return state.progress[idOf(w)]
}

export const stats = computed(() => {
  const now = Date.now()
  let fresh = 0, learning = 0, mastered = 0, due = 0
  for (const w of allWords.value) {
    const p = state.progress[idOf(w)]
    if (!p) fresh++
    else {
      if (p.box >= MASTERED_BOX) mastered++
      else learning++
      if (p.due <= now) due++
    }
  }
  return { total: allWords.value.length, fresh, learning, mastered, due }
})

export function newLeftToday() {
  ensureToday()
  return Math.max(0, DAILY_NEW - state.daily.newCount)
}

// 本轮要复习的词：到期的旧词在前，再补今天额度内的新词。
export function buildQueue(extraNew = 0): Word[] {
  const now = Date.now()
  const due = allWords.value
    .filter((w) => {
      const p = state.progress[idOf(w)]
      return p && p.due <= now
    })
    .sort((a, b) => state.progress[idOf(a)].due - state.progress[idOf(b)].due)
  const fresh = allWords.value.filter((w) => !state.progress[idOf(w)]).slice(0, newLeftToday() + extraNew)
  return [...due, ...fresh]
}

export function grade(w: Word, g: Grade) {
  ensureToday()
  const id = idOf(w)
  const now = Date.now()
  const prev = state.progress[id]
  if (!prev) state.daily.newCount++
  const p: Progress = prev ? { ...prev } : { box: 0, due: now, reps: 0, lapses: 0 }
  p.reps++
  if (g === 'again') {
    p.box = 0
    p.lapses++
    p.due = now
  } else if (g === 'hard') {
    p.box = Math.max(1, p.box)
    p.due = now + DAY
  } else {
    p.box = Math.min(p.box + 1, INTERVAL_DAYS.length - 1)
    p.due = now + INTERVAL_DAYS[p.box] * DAY
  }
  state.progress[id] = p
  save()
}

export function addWord(w: Word): string | null {
  const id = idOf(w)
  if (!id) return '单词不能为空'
  if (allWords.value.some((x) => idOf(x) === id)) return `「${w.word}」已经在词表里了`
  state.custom.unshift({ ...w, word: w.word.trim(), tag: '我的' })
  save()
  return null
}

export function removeWord(w: Word) {
  const id = idOf(w)
  state.custom = state.custom.filter((x) => idOf(x) !== id)
  delete state.progress[id]
  save()
}

export function exportData(): string {
  return JSON.stringify({ progress: state.progress, custom: state.custom, daily: state.daily }, null, 2)
}

export function importData(text: string) {
  const data = JSON.parse(text)
  if (!data || typeof data.progress !== 'object' || !Array.isArray(data.custom)) {
    throw new Error('文件格式不对')
  }
  state.progress = data.progress
  state.custom = data.custom
  state.daily = data.daily ?? { date: '', newCount: 0 }
  save()
}

export function resetProgress() {
  state.progress = {}
  state.daily = { date: '', newCount: 0 }
  save()
}

let voice: SpeechSynthesisVoice | null = null
export function speak(text: string, rate = 0.9) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  if (!voice) {
    const voices = synth.getVoices().filter((v) => v.lang.startsWith('en'))
    voice =
      voices.find((v) => v.lang === 'en-US' && /Samantha|Google US English|Ava|Allison/.test(v.name)) ??
      voices.find((v) => v.lang === 'en-US') ??
      voices[0] ??
      null
  }
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  if (voice) u.voice = voice
  synth.cancel()
  synth.speak(u)
}

// 例句里把目标词（含 deployed、tokens 这类变形）包上高亮；先转义防止自己添加的内容注入 HTML。
export function highlight(sentence: string, word: string): string {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
  const safe = esc(sentence)
  const stem = word.trim().replace(/e$/, '')
  if (!stem) return safe
  const re = new RegExp(`\\b(${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\w-]*)`, 'gi')
  return safe.replace(re, '<mark>$1</mark>')
}
