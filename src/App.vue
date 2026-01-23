<template>
  <div id="app">
    <page-loading/>
    <snackbar-notify/>
    <transition mode="out-in" name="page">
      <component :is="layout" v-if="layout"/>
    </transition>
    <change-password/>
  </div>
</template>

<style lang="scss" src="./style.scss"></style>

<script>
import Default from './layouts/Default';
import Login from './layouts/Login';
import PageLoading from '@/components/PageLoading';
import SnackbarNotify from '@/components/SnackbarNotify';
import {mapGetters} from 'vuex';

import en from 'vuetify/src/locale/en';
import es from 'vuetify/src/locale/es';
import pt from 'vuetify/src/locale/pt';
import ChangePassword from './components/ChangePassword';

export default {
  name: 'App',
  components: {
    ChangePassword,
    SnackbarNotify,
    PageLoading,
    Default,
    Login
  },
  beforeCreate() {
    const global = localStorage.getItem('globalConfig');
    if (global !== 'undefined' && global !== null) {
      this.$store.commit('general/SET_GLOBAL_CONFIG', JSON.parse(global));
    }
    this.$store.commit('login/LOAD_INIT_DATA');
    this.$vuetify.lang.locales = {'en-us': en, 'es-es': es, 'pt-br': pt};
    this.$vuetify.lang.defaultLocale = 'pt-br';

    let locale = localStorage.getItem('locale');
    if (locale) {
      this.$i18n.locale = locale;
      this.$vuetify.lang.current = locale;
    } else {
      locale = (navigator.language || navigator.browserLanguage).slice(0, 2).toLocaleLowerCase();
      const language = this.$i18n.availableLocales.find((l) => l.startsWith(locale) === true);
      if (language) {
        this.$i18n.locale = language;
        this.$vuetify.lang.current = language;
        localStorage.setItem('locale', language);
      } else {
        this.$i18n.locale = 'pt-br';
        this.$vuetify.lang.current = 'pt-br';
        localStorage.setItem('locale', 'pt-br');
      }
    }
  },
  metaInfo: {
    title: 'Solinftec',
    titleTemplate: '%s - SPA'
  },
  updated() {
    // Remove loading state
    setTimeout(() => document.body.classList.remove('app-loading'), 1);
  },
  watch: {
    $route(to, from) {
      document.title = to.meta.title ? 'SPA - ' + to.meta.title : 'SPA';
    }
  },
  computed: {
    ...mapGetters({
      layout: 'general/layout'
    })
  }
};
</script>
