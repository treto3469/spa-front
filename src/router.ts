import Vue from 'vue';
import Router from 'vue-router';
import {default as rules} from '@/middlewares/check-rules';
import Agriculture from './module/agriculture/router.js';
import Analysis from './module/analysis/router.js';
import Configuration from './module/configuration/router.js';
import Inventory from './module/inventory/router.js';
import Security from './module/security/router.js';

Vue.use(Router);

const router = new Router({
  mode: 'history',
  routes: [
    // Anonymous
    {
      path: '/login',
      name: 'login',
      component: () => import('@/module/auth/Login.vue'),
      beforeEnter: rules.navigate,
      meta: {title: 'Login', domain: 'All'}
    },
    {
      path: '/getting-started',
      name: 'getting-started',
      component: () => import('@/module/getting-started/GettingStarted.vue'),
      beforeEnter: rules.navigate,
      meta: {title: 'Install', domain: 'All'}
    },
    // Auth
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/module/home/dashboard.vue'),
      beforeEnter: rules.navigate,
      meta: {title: 'DashBoard', domain: 'All'}
    },
    {
      path: '/',
      name: 'home',
      component: () => import('@/module/home/dashboard.vue'),
      beforeEnter: rules.navigate,
      meta: {title: 'DashBoard', domain: 'All'}
    },
    ...Agriculture,
    ...Analysis,
    ...Configuration,
    ...Inventory,
    ...Security,
    // Monitoring
    {
      path: '/monitoring/map',
      name: 'map',
      component: () => import('@/module/monitoring/map/MonitoringMap.vue'),
      beforeEnter: rules.navigate,
      meta: {title: 'Monitoring', domain: 'All'}
    }
  ],
});

export default router;
