<template>
  <div id="language">
    <v-select
        v-model="locale" :hide-details="true" :items="langs"
        dense flat return-object @change="languageChange($event)">
      <template slot="selection" slot-scope="data">
        <div>
          <v-avatar :height="20" :min-width="25" :width="27" tile>
            <v-img :src="require('@/assets/flag/' + data.item + '.svg')"/>
          </v-avatar>
        </div>
      </template>
      <template slot="item" slot-scope="data">
        <template>
          <div>
            <v-avatar :height="20" :min-width="25" :width="27" tile>
              <v-img :src="require('@/assets/flag/' + data.item + '.svg')"/>
            </v-avatar>
            {{ data.item.split('-')[1].toUpperCase() }}
          </div>
        </template>
      </template>
    </v-select>
  </div>
</template>

<script>
import UserService from '@/services/UserService';

export default {
  name: 'locale-changer',
  props: [
    'dense',
    'flagW',
    'flagH'
  ],
  data() {
    return {
      langs: [],
      locale: ''
    };
  },
  created() {
    this.langs = this.$i18n.availableLocales;
    this.locale = this.$i18n.locale;
  },
  methods: {
    languageChange(lang) {
      this.$i18n.locale = lang;
      this.$vuetify.lang.current = lang;
      localStorage.setItem('locale', lang);
      UserService.changeLanguage(lang);
    }
  }
};
</script>

<style>
#language {
  width: 55px;
}

#language > .v-text-field > .v-input__control > .v-input__slot:before,
#language > .v-text-field > .v-input__control > .v-input__slot::after {
  content: unset;
}
</style>
