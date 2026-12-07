import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import WordReview from './english/WordReview.vue'
import WordList from './english/WordList.vue'
import Say from './english/Say.vue'
import RootFamilies from './english/RootFamilies.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('WordReview', WordReview)
    app.component('WordList', WordList)
    app.component('Say', Say)
    app.component('RootFamilies', RootFamilies)
  },
} satisfies Theme
