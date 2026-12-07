import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import WordReview from './english/WordReview.vue'
import WordList from './english/WordList.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('WordReview', WordReview)
    app.component('WordList', WordList)
  },
} satisfies Theme
