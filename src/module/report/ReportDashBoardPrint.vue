<template>
  <fragment>
    <v-btn class="mb-10" color="primary" bottom dark fab fixed right @click="dialog = true">
      <v-icon>mdi-printer</v-icon>
    </v-btn>
    <v-dialog v-model="dialog" max-width="700px" persistent scrollable>
      <v-card>
        <v-card-title class="text-center font-weight-bold">
          {{ $t('reportDashBoard.reports.title') }}
          <v-spacer/>
          <v-btn-toggle v-model="model.format" shaped mandatory >
            <v-btn>
              <v-icon color="red">mdi-file-pdf</v-icon>
              pdf
            </v-btn>
            <v-btn>
              <v-icon color="green">mdi-file-excel</v-icon>
              excel
            </v-btn>
          </v-btn-toggle>
        </v-card-title>
        <v-divider/>
        <v-card-text class="pb-0">
          <v-form ref="form" v-model="valid">
            <v-row justify="center" align="center">
              <v-col class="pb-0">
                <v-autocomplete
                    v-model="model.cycle"
                    :items="cropCycleLight" placeholder=" "
                    :label="$t('cropCycle.table.title')"
                    item-text="title" item-value="id"
                    outlined dense return-object
                />
                <v-autocomplete
                    v-model="model.report"
                    :items="titles" placeholder=" "
                    :label="$t('reportDashBoard.reports.title')"
                    item-text="title" item-value="id"
                    return-object outlined dense
                />
                <v-btn-toggle
                    v-if="model.report && model.report.id===5"
                    v-model="model.range" @change="calculateRange"
                >
                  <v-btn>
                    <v-icon>+7d</v-icon>
                  </v-btn>
                  <v-btn>
                    <v-icon>+15d</v-icon>
                  </v-btn>
                  <v-btn>
                    <v-icon>custom</v-icon>
                  </v-btn>
                </v-btn-toggle>
                <v-menu
                    ref="menu"
                    v-model="menu"
                    :disabled="model.range !== 2"
                    :close-on-content-click="false"
                    :return-value.sync="model.dates"
                    transition="scale-transition"
                    offset-y min-width="auto"
                    v-if="model.report && model.report.id===5"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                        :value="dateRangeText" class="pt-4"
                        :label="$t('reportDashBoard.reports.dates')"
                        prepend-icon="mdi-calendar" outlined dense
                        readonly v-bind="attrs" v-on="on"
                        placeholder=" "
                    ></v-text-field>
                  </template>
                  <v-date-picker
                      v-model="model.dates"
                      :min="model.cycle.startDate"
                      :max="model.cycle.endDate"
                      no-title scrollable range
                  >
                    <v-spacer></v-spacer>
                    <v-btn text color="primary" @click="menu = false">
                      {{ $t('general.dialog.close') }}
                    </v-btn>
                    <v-btn text color="primary" @click="$refs.menu.save(model.dates)">
                      ok
                    </v-btn>
                  </v-date-picker>
                </v-menu>
                <v-autocomplete-select-all
                    :label="$t('phenologicalEvolution.table.selected')"
                    :items="listPhenotypes" v-model="model.states"
                    item-text="name" item-value="id"
                    outlined multiple dense placeholder=" "
                    v-if="model.report && model.report.id===6"
                />
              </v-col>
            </v-row>
            <selection-map
                v-if="model.report && model.report.id===6"
                v-model="model.locations"
                :items="locationsList"
                item-text="name" item-value="id"
                multiple selection
            />
          </v-form>
        </v-card-text>
        <v-divider/>
        <v-card-actions class="card-action">
          <v-spacer/>
          <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
            {{ $t('general.dialog.close') }}
          </v-btn>
          <v-btn
              :disabled="!valid" class="px-5" color="primary" small tile
              @click="$store.dispatch(model.report.action, model)"
          >
            {{ $t('reportDashBoard.reports.generate') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </fragment>
</template>

<script>
import moment from 'moment';
import {mapActions, mapGetters} from 'vuex';
import VAutocompleteSelectAll from '../../components/AutoCompleteSelectAll';
import SelectionMap from '../../components/SelectionMap';

export default {
  name: 'ReportDashBoardPrint',
  components: {SelectionMap, VAutocompleteSelectAll},
  data() {
    return {
      valid: false,
      dialog: false,
      menu: false,
      model: {
        format: 0,
        cycle: null,
        report: null,
        range: undefined,
        dates: [],
        states: [],
        locations: [],
      }
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading'
    }),
    calculateRange() {
      this.model.dates = [];
      switch (this.model.range) {
        case 0:
          this.model.dates.push(moment().format('YYYY/MM/DD'));
          this.model.dates.push(moment().add(7, 'day').format('YYYY/MM/DD'));
          break;
        case 1:
          this.model.dates.push(moment().format('YYYY/MM/DD'));
          this.model.dates.push(moment().add(15, 'day').format('YYYY/MM/DD'));
          break;
      }
    },
    closeView() {
      this.dialog = false;
      this.$refs.form.reset();
    }
  },
  computed: {
    ...mapGetters({
      cropCycleLight: 'cropCycle/cropCycleLight',
      locationsList: 'locations/locationsList',
      listPhenotypes: 'phenotypes/listPhenotypes'
    }),
    dateRangeText() {
      return this.model.dates.join(' ~ ');
    },
    titles() {
      return [
        {
          id: 0,
          title: this.$t('reportDashBoard.reports.planedActivityDetail'),
          general: false, action: 'reportDashBoard/getReportPlannedActivities'
        },
        {
          id: 1,
          title: this.$t('reportDashBoard.reports.planedActivityGeneral'),
          general: true, action: 'reportDashBoard/getReportPlannedActivities'
        },
        {
          id: 2,
          title: this.$t('reportDashBoard.reports.phenologicalEvolution'),
          action: 'reportDashBoard/getPhenologicalEvolution'
        },
        {
          id: 3,
          title: this.$t('reportDashBoard.reports.supplies'),
          action: 'reportDashBoard/getSupplies'
        },
        {
          id: 4,
          title: this.$t('reportDashBoard.reports.varieties'),
          action: 'reportDashBoard/getVarieties'
        },
        {
          id: 5,
          title: this.$t('reportDashBoard.reports.planedActivityRangeTime'),
          action: 'reportDashBoard/getPlanedActivityRangeTime'
        },
        {
          id: 6,
          title: this.$t('reportDashBoard.reports.planedActivityCross'),
          action: 'reportDashBoard/getPlanedActivityCross'
        },
      ];
    }
  }
};
</script>

<style scoped>

</style>