import { createRouter, createWebHistory } from 'vue-router'

// Page imports (to be created)
import Home from '../pages/Home.vue'
import AboutHijab from '../pages/AboutHijab.vue'
import Modesty from '../pages/Modesty.vue'
import QuranHadith from '../pages/QuranHadith.vue'
import HijabStyles from '../pages/HijabStyles.vue'
import Blog from '../pages/Blog.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about-hijab', name: 'AboutHijab', component: AboutHijab },
  { path: '/modesty', name: 'Modesty', component: Modesty },
  { path: '/quran-hadith', name: 'QuranHadith', component: QuranHadith },
  { path: '/hijab-styles', name: 'HijabStyles', component: HijabStyles },
  { path: '/blog', name: 'Blog', component: Blog },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
