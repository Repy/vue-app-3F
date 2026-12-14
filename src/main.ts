import { createApp } from 'vue'
import './style.css'
import App from './App.vue'


import { createWebHistory, createRouter } from 'vue-router'

import UserPage from './UserPage.vue'
import PhotoPage from './PhotoPage.vue'
import PhotoDetailPage from './PhotoDetailPage.vue'

const routes = [
  { path: '/', component: UserPage },
  { path: '/photos', component: PhotoPage },
  { path: '/photos/:id', component: PhotoDetailPage },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})


createApp(App).use(router).mount('#app')
