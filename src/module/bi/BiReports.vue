<template>
  <div id="pbiContainer" class="px-0 py-0" style="height: 870px; width: 100%"/>
</template>

<script>
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'BiReports',
  data: () => ({
    report: {},
    element: {},
  }),
  mounted() {
    setTimeout(() => this.mountPowerBI(), 2000);
  },
  created() {
    this.getToken();
  },
  methods: {
    ...mapActions({
      getToken: 'bi/getToken'
    }),
    ...mapMutations({}),
    mountPowerBI() {
      this.element = document.getElementById('pbiContainer');
      powerbi.embed(this.element, this.config);
    }
  },
  computed: {
    ...mapGetters({
      config: 'bi/config'
    }),
    ...mapState({})
  }
};
</script>

<style lang="scss" scoped>

</style>
