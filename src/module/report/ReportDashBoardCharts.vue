<template>
  <v-row class="px-2">
    <template v-for="(cycle, index) in cropCycleLight">
      <v-col cols="12" md="6" :key="`${index}-pie`">
        <v-card v-if="pieTask(cycle).series[0].data.length !== 0" class="elevation-3">
          <charts :options="pieTask(cycle)"/>
        </v-card>
        <v-sheet v-if="pieTask(cycle).series[0].data.length === 0" class="px-3 pt-3 pb-3 elevation-3" color="grey lighten-4">
          <v-skeleton-loader class="mx-auto" type="card"/>
        </v-sheet>
      </v-col>
      <v-col cols="12" md="6" :key="`${index}-cost`">
        <v-card v-if="lineCost(cycle).series[0].data.length !== 0" class="elevation-3">
          <charts :options="lineCost(cycle)"/>
        </v-card>
        <v-sheet v-if="lineCost(cycle).series[0].data.length === 0" class="px-3 pt-3 pb-3 elevation-3" color="grey lighten-4">
          <v-skeleton-loader class="mx-auto" type="card"/>
        </v-sheet>
      </v-col>
      <v-col cols="12" md="6" :key="`${index}-area`">
        <v-card v-if="lineArea(cycle).series[0].data.length !== 0" class="elevation-3">
          <charts :options="lineArea(cycle)"/>
        </v-card>
        <v-sheet v-if="lineArea(cycle).series[0].data.length === 0" class="px-3 pt-3 pb-3 elevation-3" color="grey lighten-4">
          <v-skeleton-loader class="mx-auto" type="card"/>
        </v-sheet>
      </v-col>
    </template>
  </v-row>
</template>

<script>

import {mapActions, mapGetters, mapMutations} from 'vuex';

export default {
  name: 'ReportDashBoardCharts',
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.getAllCycles()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      getAllCycles: 'reportDashBoard/getAllCycles',
      taskStatusByCycles: 'reportDashBoard/taskStatusByCycles',
    }),
    ...mapMutations({
      reset: 'reportDashBoard/reset',
    })
  },
  computed: {
    ...mapGetters({
      cropCycleLight: 'cropCycle/cropCycleLight',
      pieTask: 'reportDashBoard/pieTask',
      lineCost: 'reportDashBoard/lineCost',
      lineArea: 'reportDashBoard/lineArea',
    })
  }
};
</script>
