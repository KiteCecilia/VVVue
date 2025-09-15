import { createRouter, createWebHistory } from 'vue-router';
// 确保路径正确指向实际存在的文件

import HomeView from '../components/HomePage.vue';
import ProjectPage from '@/components/ProjectPage.vue';
import ProfilePage from '@/components/ProfilePage.vue';
import ServicePage from '@/components/ServicePage.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/Project',
    name: 'Project',
    component: ProjectPage
  },
  {
    path: '/Profile',
    name: 'Profile',
    component: ProfilePage
  },
  {
    path: '/Service',
    name: 'Service',
    component: ServicePage
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;