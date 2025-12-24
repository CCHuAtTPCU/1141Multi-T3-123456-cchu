import { createRouter, createWebHistory } from 'vue-router';
import VisMe from '../components/VisMe.vue';
import About from '../components/About.vue';
import Bio from '../components/Bio.vue';
import Skills from '../components/Skills.vue';
import Contact from '../components/Contact.vue';

const routes = [
  { path: '/', component: VisMe },
  { path: '/about', component: About },
  { path: '/bio', component: Bio },
  { path: '/skills', component: Skills },
  { path: '/contact', component: Contact },

  // ⭐ EditBio route
  {
    path: '/editbio',
    name: 'EditBio',
    component: () => import('../views/EditBio.vue'),
  },
  {
    path: '/editskill',
    name: 'EditSkill',
    component: () => import('../views/EditSkill.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
