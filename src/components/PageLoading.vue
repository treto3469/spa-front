<template>
  <v-overlay :value="loading" class="over-custom" z-index="500">
    <v-progress-circular :width="8" color="light-blue" indeterminate size="120"/>
  </v-overlay>
</template>

<script>
import {mapGetters} from 'vuex';

export default {
  name: 'Loading',
  computed: {
    ...mapGetters({
      loading: 'general/isLoading'
    })
  }
};
</script>

<style lang="scss">
.over-custom {
  .v-overlay__content {
    color: #3ba3e0fc;
  }
}
</style>
