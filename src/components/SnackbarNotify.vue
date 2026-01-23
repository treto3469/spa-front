<template>
  <v-snackbar v-model="snackBar.model" :color="snackBar.type" :timeout="4000" right>
    {{ snackBar.text }}
    <template v-slot:action="{ attrs }">
      <v-btn v-bind="attrs" icon @click="snackBar.model = false">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script>
import {mapState} from 'vuex';

export default {
  name: 'SnackbarNotify',
  computed: {
    ...mapState({
      snackBarState: (state) => state.general.snackBar,
    }),
    snackBar: {
      get() {
        return this.snackBarState;
      },
      set(value) {
        this.$store.commit('general/SET_SNACKBAR_NOTIFY', {value});
      },
    },
  },
};
</script>

<style>
.error {
  background-color: var(--v-error-base) !important;
}

.info {
  background-color: var(--v-info-base) !important;
}

.success {
  background-color: var(--v-success-base) !important;
}
</style>
