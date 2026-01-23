<template>
  <v-dialog v-model="showChangePassword" max-width="450px" persistent scrollable>
    <v-card>
      <v-card-title>
        <v-icon class="mr-2">mdi-shield-key</v-icon>
        {{ $t('auth.fields.changePassword') }}
      </v-card-title>
      <v-divider/>
      <v-card-text class="pt-4 pb-0">
        <v-form ref="form" v-model="valid">
          <v-text-field
              v-model="model.oldPassword"
              :label="$t('auth.fields.oldPassword')"
              prepend-inner-icon="mdi-lock"
              @click:append="cp = !cp"
              :type="cp ? 'password' : 'text'"
              :rules="requireRules" class="required"
              :append-icon="cp ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
              outlined dense placeholder=" "
          />
          <v-text-field
              v-model="model.newPassword"
              :label="$t('auth.fields.newPassword')"
              prepend-inner-icon="mdi-lock"
              @click:append="np = !np"
              :type="np ? 'password' : 'text'"
              :rules="minRules(5)" class="required"
              :append-icon="np ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
              outlined dense placeholder=" "
          />
          <v-text-field
              v-model="model.confirmNewPassword"
              :label="$t('auth.fields.confirmNewPassword')"
              prepend-inner-icon="mdi-lock"
              @click:append="rp = !rp"
              :type="rp ? 'password' : 'text'"
              :rules="confirmPasswordRules(5,model.newPassword)" class="required"
              :append-icon="rp ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
              outlined dense placeholder=" "
          />
        </v-form>
      </v-card-text>
      <v-divider/>
      <v-card-actions class="card-action">
        <v-spacer/>
        <v-btn class="mr-2" color="grey" outlined small tile @click="closeDialog">
          {{ $t('auth.dialog.cancel') }}
        </v-btn>
        <v-btn color="green darken-1" :disabled="!valid" outlined small tile @click="passwordChange(model)">
          {{ $t('auth.dialog.accept') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';

export default {
  name: 'ChangePassword',
  data() {
    return {
      cp: true,
      np: true,
      rp: true,
      valid: false,
      model: {
        newPassword: null,
        oldPassword: null,
        confirmNewPassword: null
      }
    };
  },
  watch: {
    show: 'changeDialog'
  },
  methods: {
    ...mapActions({
      passwordChange: 'general/passwordChange'
    }),
    changeDialog() {
      this.dialog = !this.dialog;
    },
    closeDialog() {
      this.showChangePassword = false;
      this.$refs.form.reset();
    }
  },
  computed: {
    ...mapGetters({
      requireRules: 'general/requireRules',
      minRules: 'general/minRules',
      confirmPasswordRules: 'general/confirmPasswordRules',
    }),
    passwordConfirmationRule() {
      return () => (this.model.newPassword === this.model.confirmNewPassword) || 'Password must match';
    },
    showChangePassword: {
      get() {
        return this.$store.state.general.showChangePassword;
      },
      set(value) {
        this.$store.commit('general/SHOW_CHANGE_PASSWORD', value);
      }
    },
  }
};
</script>
