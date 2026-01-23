<template>
  <v-container fluid>
    <v-row dense>
      <v-col v-if="editOrAdd" class="mb-2" cols="12">
        <weather-analysis-criteria :hasWriter="hasWriter" :view="view"/>
      </v-col>
      <v-col cols="12">
        <v-card class="mx-auto">
          <v-app-bar color="grey darken-3" dark>
            <v-spacer/>
            <v-btn v-if="(!editOrAdd && hasWriter)" icon @click="addOrEditCk">
              <v-icon>mdi-plus</v-icon>
            </v-btn>
          </v-app-bar>
          <v-list-item three-line>
            <v-list-item-content>
              <div>{{ $t('weatherAnalysis.table.list') }}</div>
              <p class="text-h4 text--primary">{{ $t('weatherAnalysis.table.title') }}</p>
              <v-data-table
                  :headers="header"
                  :items="weatherList"
                  :items-per-page="15"
                  class="elevation-1"
              >
                <template v-slot:item.action="{ item }">
                  <v-icon :id="item.id" v-to-top
                          :disabled="(item.id === itemSelected.id)" class="mr-2" small
                          @click="viewItem(item)"> mdi-eye
                  </v-icon>
                  <v-icon v-if="hasWriter" :id="item.id"
                          v-to-top :disabled="(item.id === itemSelected.id)" class="mr-2"
                          small @click="editItem(item)"> mdi-pencil
                  </v-icon>
                  <v-icon v-if="hasWriter" :disabled="(item.id === itemSelected.id)"
                          small @click="deleteItem(item)">mdi-delete
                  </v-icon>
                </template>
                <template v-slot:item.analysisDate="{ item }">
                  <label> {{ item.analysisDate | formatDate }}</label>
                </template>
              </v-data-table>
            </v-list-item-content>
          </v-list-item>
        </v-card>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">{{ $t('weatherAnalysis.dialog.title') }}</v-card-title>
          <v-card-text>{{ $t('weatherAnalysis.dialog.message') }}</v-card-text>
          <v-card-actions>
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('weatherAnalysis.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('weatherAnalysis.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import WeatherAnalysisCriteria from '@/module/analysis/weather-analysis/WeatherAnalysisCriteria.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
import i18n from '@/plugins/i18n';

export default {
  name: 'WeatherAnalysis',
  metaInfo: {
    title: 'Weather Analysis'
  },
  components: {
    WeatherAnalysisCriteria
  },
  data() {
    return {
      item: '',
      dialog: false,
      view: false,
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      fetchListWeatherAnalysis: 'weatherAnalysis/fetchListWeatherAnalysis',
      deleteWeatherAnalysis: 'weatherAnalysis/deleteWeatherAnalysis',
      fetchListAgricultureCriteria: 'agricultureCriteria/fetchListAgricultureCriteria',
      fetchListLocations: 'locations/fetchListLocations',
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      reset: 'weatherAnalysis/reset',
    }),
    ...mapMutations({
      addOrEdit: 'weatherAnalysis/addOrEdit'
    }),
    editItem(item) {
      if (this.view) {
        this.view = false;
      }
      this.editOrAdd = true;
      this.itemSelected = item;
    },
    viewItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.view = true;
    },
    addOrEditCk() {
      this.addOrEdit();
      this.view = false;
    },
    deleteItemDialog() {
      this.deleteWeatherAnalysis([this.item.id, this.$toast]);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
  },
  computed: {
    ...mapGetters({
      weatherList: 'weatherAnalysis/weatherList'
    }),
    ...mapState({
      editOrAddState: (state) => state.weatherAnalysis.editOrAdd,
      itemSelectedState: (state) => state.weatherAnalysis.itemSelected,
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('weatherAnalysis/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('weatherAnalysis/SET_ITEM_SELECTED', {data});
      }
    },

    header: () => [
      {text: i18n.t('weatherAnalysis.table.name'), value: 'name', align: 'left', sortable: true},
      {text: i18n.t('weatherAnalysis.table.comments'), value: 'comments', align: 'left', sortable: true},
      {
        text: i18n.t('weatherAnalysis.table.analysisDate'),
        value: 'analysisDate', align: 'left', sortable: true
      },
      {text: i18n.t('weatherAnalysis.table.action'), value: 'action', align: 'center', sortable: false},
    ]
  },
  created() {
    this.reset();
    this.fetchListLocations(this.$toast);
    this.fetchListWeatherAnalysis(this.$toast);
    this.fetchListAgricultureCriteria(this.$toast);
  }
};
</script>
