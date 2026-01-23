<template>
  <v-app-bar id="navbar" :clipped-left="clippedMenu" app color="blue lighten-1" dense elevation="1"
             class="d-print-none">
    <v-avatar class="mr-2" size="36">
      <img alt="" src="./../../assets/logo.svg">
    </v-avatar>
    <v-toolbar-title class="mr-2 ml-2 pr-2 font-weight-bold white--text">SPA</v-toolbar-title>
    <v-divider vertical/>
    <!-- <v-app-bar-nav-icon @click.stop="$emit('clicked')"></v-app-bar-nav-icon>-->
    <v-spacer/>
    <notify/>
    <language-select/>
    <v-menu offset-y>
      <template v-slot:activator="{ on }">
        <v-btn v-on="on" class="text-capitalize white--text" text>
          {{ username.replace('.', ' ') }}
        </v-btn>
      </template>
      <v-list flat>
        <v-list-item dense @click="showChangePasswordDialog">
          <v-list-item-content class="pb-0 pt-0">
            <v-list-item-title class="pb-0 pt-0">
              <v-btn icon>
                <v-icon>mdi-shield-key</v-icon>
              </v-btn>
              {{ $t('auth.fields.changePassword') }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item dense @click="logout()">
          <v-list-item-content class="pb-0 pt-0">
            <v-list-item-title class="pb-0 pt-0">
              <v-btn icon>
                <v-icon color="error">mdi-logout</v-icon>
              </v-btn>
              {{ $t('general.text.logout') }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>
<script>
import {mapGetters} from 'vuex';
import Notify from '@/components/Notify.vue';
import LanguageSelect from '@/components/LanguajeSelect';

export default {
  name: 'app-layout-navbar',
  props: {
    clippedMenu: Boolean
  },
  components: {
    Notify,
    LanguageSelect
  },
  methods: {
    logout() {
      this.$store.dispatch('login/logout');
    },
    showChangePasswordDialog() {
      this.$store.dispatch('general/changePassword', true);
    }
  },
  computed: {
    ...mapGetters({
      username: 'login/username',
    }),
  }
};
</script>
<style>
#navbar > .v-toolbar__content {
  padding-right: 0;
}

#navbar {
  background: linear-gradient(45deg, transparent, black);
}
</style>
