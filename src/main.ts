import Vue from 'vue';
import './plugins/index';
import './filter';
import './directives';
import App from './App.vue';
import router from './router';
import vuetify from './plugins/vuetify';
import store from './store';
import i18n from './plugins/i18n';
import {VueMaskDirective} from 'v-mask';
import Fragment from 'vue-fragment';

Vue.config.productionTip = false;
Vue.prototype.$appMap = {
  mapBox: null
};

Vue.directive('mask', VueMaskDirective);

Vue.use(Fragment.Plugin);

new Vue({
  router,
  store,
  vuetify,
  i18n,
  render: (h) => h(App)
}).$mount('#app');
