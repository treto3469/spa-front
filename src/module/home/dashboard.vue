<template>
  <v-container class="pa-0" fluid>
    <v-tabs
        background-color="#f3f3f3"
        class="elevation-3 px-3" color="primary"
        :centered="true" :grow="true"
        height="72"
    >
      <v-tab>
        <v-icon class="mr-2" large>mdi-weather-partly-cloudy</v-icon>
      </v-tab>
      <v-tab>
        <v-icon class="mr-2" large>mdi-chart-bar</v-icon>
      </v-tab>
      <v-tab-item>
        <weather/>
      </v-tab-item>
      <v-tab-item>
        <report-dash-board-charts/>
      </v-tab-item>
    </v-tabs>
    <report-dash-board-print/>
  </v-container>
</template>

<script>
import {mapActions} from 'vuex';
import Weather from '@/components/Weather';
import ReportDashBoardPrint from '@/module/report/ReportDashBoardPrint';
import ReportDashBoardCharts from '@/module/report/ReportDashBoardCharts';

export default {
  components: {
    ReportDashBoardPrint,
    ReportDashBoardCharts,
    Weather
  },
  created() {
    this.showLoading();
    Promise.all([
      this.fetchListCropCycle(),
      this.fetchListLocations(),
      this.fetchListPhenotypes()
    ]).then(() => this.hideLoading());

  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCropCycle: 'cropCycle/fetchListCropCycleLight',
      fetchListLocations: 'locations/fetchListLocations',
      fetchListPhenotypes: 'phenotypes/fetchListPhenotypes'
    })
  }
};
</script>
