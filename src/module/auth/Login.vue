<template>
  <v-app :style="{'background-image' : 'url('+image+')'}" class="bg-login">
    <v-main>
      <v-container class="fill-height pa-0" fluid>
        <v-row align="end" justify="start">
          <v-col :class="{'justify-end': marginR, 'justify-center': !marginR}" class="d-flex" cols="12">
            <v-card :class="{'mr-15': marginR}" class="elevation-12 overflow-hidden" style="background-color: #fff9">
              <v-card-text>
                <v-row align="center" justify="center">
                  <v-col class="pa-0 mt-n4" cols="5">
                    <v-img :src="require('@/assets/logo.svg')" max-height="150" max-width="300"/>
                  </v-col>
                  <v-col class="pa-0 mt-n9" cols="9">
                    <v-img :src="require('@/assets/Solinftec.svg')" max-height="80" max-width="250"/>
                  </v-col>
                  <v-col class="text-center" cols="12">
                    <label class="text-h2 d-block">SPA</label>
                    <label class="display-5">{{ $t('auth.fields.title') }}</label>
                  </v-col>
                </v-row>
                <v-form ref="form" v-model="valid">
                  <v-text-field
                      v-model="credentials.username"
                      :label="$t('auth.fields.username')" :rules="requireRules"
                      class="required"
                      prepend-inner-icon="mdi-account"
                  />
                  <v-text-field
                      v-model="credentials.password"
                      :append-icon="show ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                      :label="$t('auth.fields.password')"
                      :rules="requireRules" :type="show ? 'text' : 'password'"
                      class="required"
                      prepend-inner-icon="mdi-lock"
                      @click:append="show = !show"
                      @keyup.enter="login"
                  />
                </v-form>
              </v-card-text>
              <v-divider/>
              <v-card-actions class="pa-0">
                <v-btn :disabled="!valid" :loading="load" block color="#d28a0b" style="border-radius: 0" x-large
                       @click="login">
                  {{ $t('auth.fields.login') }}
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import {mapActions, mapGetters, mapState} from 'vuex';

export default {
  name: 'Login',
  data: () => ({
    valid: false,
    show: false,
    marginR: true,
    image: ''
  }),
  created() {
    this.onLoadBg();
  },
  watch: {
    '$vuetify.breakpoint.width': 'onLoadBg'
  },
  methods: {
    ...mapActions({
      login: 'login/login'
    }),
    onLoadBg() {
      switch (this.$vuetify.breakpoint.name) {
        case 'xs':
          this.marginR = false;
          this.image = require('@/assets/img/bg/bg-sm.jpg');
          break;
        case 'sm':
          this.marginR = false;
          this.image = require('@/assets/img/bg/bg-md.jpg');
          break;
        case 'md':
          this.marginR = true;
          this.image = require('@/assets/img/bg/bg-md.jpg');
          break;
        case 'lg':
          this.marginR = true;
          this.image = require('@/assets/img/bg/bg-xl.jpg');
          break;
        case 'xl':
          this.marginR = true;
          this.image = require('@/assets/img/bg/bg-xl.jpg');
          break;
        default:
          this.marginR = true;
          this.image = require('@/assets/img/bg/bg-xl.jpg');
          break;
      }
    }
  },
  computed: {
    ...mapGetters({
      requireRules: 'general/requireRules',
      load: 'login/load'
    }),
    ...mapState({
      credentialsState: (state) => state.login.credentials
    }),
    credentials: {
      get() {
        return this.credentialsState;
      },
      set(data) {
        this.$store.commit('login/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>

<style scoped>
.bg-login {
  background-size: cover;
  background-color: #eeeeee;
  background-repeat: no-repeat;
}

.v-card {
  border-radius: 100px 0;
  width: 320px;
  min-width: 320px;
  max-width: 320px;
}

.display-5 {
  font-size: 16px;
}
</style>
