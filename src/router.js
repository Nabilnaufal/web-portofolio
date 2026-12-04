import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import StackView from './views/StackView.vue';
import WorkView from './views/WorkView.vue';
import ContactView from './views/ContactView.vue';

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'home', component: HomeView },
    { path: '/stack', name: 'stack', component: StackView },
    { path: '/work', name: 'work', component: WorkView },
    { path: '/contact', name: 'contact', component: ContactView },
  ],
  scrollBehavior() { return { top: 0 }; },
});
