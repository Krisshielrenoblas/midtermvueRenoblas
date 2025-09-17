import { createRouter, createWebHistory } from 'vue-router'
import StudentForm from '/src/views/StudentForm.vue'
import UniversityList from '/src/views/UniversityList.vue'
import UniversitySearch from '/src/views/UniversitySearch.vue'

const routes = [
  { path: '/', name: 'Student Form', component: StudentForm },
  { path: '/about', name: 'University List', component: UniversityList },
  { path: '/post-search', name: 'University Seach', component: UniversitySearch },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router