<template>
  <v-card class="mx-auto">
    <v-app-bar color="grey darken-3" dark>
      <v-spacer/>
      <v-btn v-if="!view" class="mr-2" color="error" small @click="cancel(oldStateItem)">
        {{ $t('weatherAnalysis.dialog.cancel') }}
        <v-icon dark right>mdi-cancel</v-icon>
      </v-btn>
      <v-btn v-if="!view" :disabled="!valid" color="success" small @click="saveTexture">{{ formTitle }}
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
      <v-btn v-if="view" class="mr-2" color="error" small @click="cancel({})">
        {{ $t('general.dialog.close') }}
        <v-icon dark right>mdi-close</v-icon>
      </v-btn>
    </v-app-bar>
    <v-container>
      <div>{{ formTitle }}</div>
      <p class="text-h4 text--primary">{{ $t('weatherAnalysis.table.title') }}</p>
      <v-form ref="form" v-model="valid">
        <v-row justify="space-around">
          <v-col cols="12" md="6">
            <v-text-field
                v-model="itemSelected.name"
                :counter="80" :label="$t('weatherAnalysis.fields.name')"
                :readonly="view" :rules="lengthRules(80)"
                class="required" required
            />
            <v-text-field
                v-if="view"
                :label="$t('weatherAnalysis.fields.analysisDate')"
                :value="itemSelected.analysisDate | formatDate('DD/MM/YYYY')"
                readonly
            />
            <VuetifyDateTime v-if="!view"
                             v-model="itemSelected.analysisDate" :label="$t('weatherAnalysis.fields.analysisDate')"
                             v-bind:options="options"/>
            <v-autocomplete
                v-model="itemSelected.location"
                :items="locationsList"
                :label="$t('weatherAnalysis.fields.location')" :readonly="view"
                :rules="selectRule"
                append-outer-icon="mdi-map-marker-multiple"
                class="required" item-text="name"
                required
                return-object
                @change="changeLocation"
                @click:append-outer="showDialogMap = true"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-data-table
                :headers="headers"
                :items="itemSelected.weatherParametersList"
            >
              <template v-slot:item.action="{ item }">
                <v-icon v-if="(hasWriter && !view)" class="mr-2" small
                        @click="editItem(item)"> mdi-pencil
                </v-icon>
                <v-icon v-if="(hasWriter && !view)" small
                        @click="deleteItem(item)">mdi-delete
                </v-icon>
              </template>
              <template v-slot:body.append>
                <v-dialog v-model="dialog" max-width="500px" persistent scrollable>
                  <template v-slot:activator="{ on }">
                    <v-btn v-if="!view" v-on="on" class="mt-2" color="success" small>
                      {{ $t('weatherAnalysis.table.new') }}
                    </v-btn>
                  </template>
                  <v-card>
                    <v-card-title>
                      <span class="text-h5">{{ formTitleCriteria }}</span>
                    </v-card-title>
                    <v-card-text>
                      <v-container>
                        <v-row>
                          <v-col cols="12" md="5" sm="6">
                            <v-text-field v-if="!addCriteriaButton"
                                          v-model="agricultureCriteria.agricultureAnalysisCriteria.name"
                                          :label="$t('weatherAnalysis.table.name')"/>
                            <v-autocomplete v-if="addCriteriaButton"
                                            v-model="agricultureCriteria.agricultureAnalysisCriteria"
                                            :items="aviableCriteria"
                                            :label="$t('weatherAnalysis.table.name')"
                                            :return-object="true"
                                            item-text="name"
                            />
                          </v-col>
                          <v-col cols="12" md="5" sm="6">
                            <v-text-field
                                v-model="agricultureCriteria.value"
                                :label="$t('weatherAnalysis.table.value')"
                                type="number"/>
                          </v-col>
                          <v-col cols="12" md="5" sm="6">
                            <v-text-field
                                v-model="agricultureCriteria.minimumPermissibleValue"
                                :label="$t('weatherAnalysis.table.min')"
                                type="number"/>
                          </v-col>
                          <v-col cols="12" md="5" sm="6">
                            <v-text-field
                                v-model="agricultureCriteria.maximumPermissibleValue"
                                :label="$t('weatherAnalysis.table.max')"
                                type="number"/>
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer/>
                      <v-btn color="blue darken-1" text @click="close">
                        {{ $t('weatherAnalysis.dialog.cancel') }}
                      </v-btn>
                      <v-btn color="blue darken-1" text @click="saveItem">
                        {{ $t('weatherAnalysis.dialog.save') }}
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </template>
            </v-data-table>
          </v-col>
        </v-row>
        <v-row class="mt-5 mx-3" justify="center">
          <v-textarea
              v-model="itemSelected.comments"
              :hint="$t('weatherAnalysis.fields.hint')"
              :label="$t('weatherAnalysis.fields.comments')" :readonly="view"
              outlined
          />
        </v-row>
      </v-form>
    </v-container>
    <v-row justify="center">
      <v-dialog v-model="showDialogMap" heigth="100%" persistent>
        <v-card ref="mapDialogContainer">
          <v-card-title class="text-h5">{{ $t('cropCycle.dialog.titleMap') }}</v-card-title>
          <v-card-text>
            <!-- <map-box ref="mapLocations" :displayDrawControlsDefault="false" :drawControl="true"
                      :geolocateControl="true" :mapConfiguration="mapConfig"
                      :mapHeight="dialogMapHeigth" :navigationControl="true" :scaleControl="true"
                      :searchControl="true" v-on:layerClick="layerMapClick"
                      v-on:loadComplete="loadMapComplete"/>-->
          </v-card-text>
          <v-card-actions>
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="showDialogMap = false">
              {{ $t(view ? 'general.dialog.close' : 'weatherAnalysis.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" color="green darken-1" text @click="showDialogMap = false">
              {{ $t('weatherAnalysis.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-card>
</template>

<script>
import repeatedElement from '@/mixins/repeatedElement';
import VuetifyDateTime from '@/components/VuetifyDateTime.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'weather-analysis-criteria',
  mixins: [repeatedElement],
  props: ['hasWriter', 'view'],
  components: {
    VuetifyDateTime,
  },
  created() {
    if (this.itemSelected.id === '' || this.itemSelected.id === undefined) {
      this.itemSelected = this.preListAgriElemByCriteria(this.listAgriculture);
    } else {
      this.preListAgriElemByCriteria(this.listAgriculture);
      this.oldStateItem = Object.assign({}, this.itemSelected);
    }
    this.dialogMapHeigth = (window.innerHeight - 250) + 'px';
  },
  data: () => {
    return {
      valid: false,
      dialog: false,
      oldState: {},
      oldStateItem: {},
      addCriteriaButton: true,
      showDialogMap: false,
      dialogMapHeigth: '500px',
      dataLayer: {}
    };
  },
  methods: {
    ...mapActions({
      createWeatherAnalysis: 'weatherAnalysis/createWeatherAnalysis',
      editWeatherAnalysis: 'weatherAnalysis/editWeatherAnalysis',
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      addCriteria: 'weatherAnalysis/addCriteria',
      editCriteria: 'weatherAnalysis/editCriteria',
      deleteCriteria: 'weatherAnalysis/deleteCriteria',
      resetCriteria: 'weatherAnalysis/resetCriteria',
    }),
    ...mapMutations({
      addOrEdit: 'weatherAnalysis/addOrEdit',
      cancel: 'weatherAnalysis/cancel',
    }),
    saveTexture() {
      if (!this.repeatedElement(this.itemSelected, this.weatherList, ['name'], 'weatherAnalysis')) {
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createWeatherAnalysis(this.$toast) :
            this.editWeatherAnalysis(this.$toast);
      }
    },
    saveItem() {
      this.dialog = false;
      if (this.addCriteriaButton) {
        this.addCriteria();
      }
      this.resetCriteria();
      this.addCriteriaButton = true;
    },
    editItem(item) {
      this.dialog = true;
      this.addCriteriaButton = false;
      this.oldState = JSON.parse(JSON.stringify(item));
      this.agricultureCriteria = item;
    },
    deleteItem(item) {
      this.deleteCriteria(item);
    },
    close() {
      if (!this.addCriteriaButton) {
        this.editCriteria(this.oldState);
      }
      this.dialog = false;
      this.addCriteriaButton = true;
      this.resetCriteria();
    },
    loadMapComplete() {
      this.dataLayer = {type: 'FeatureCollection', features: []};
      const selected = JSON.parse(this.itemSelected.location.location).features[0];
      for (const locationItem of this.locationsList) {
        const location = JSON.parse(locationItem.location).features[0];
        if (location.properties.cdFazenda === selected.properties.cdFazenda &&
            location.properties.cdZona === selected.properties.cdZona &&
            location.properties.cdTalhao === selected.properties.cdTalhao) {
          location.properties.selected = 'true';
        }
        this.dataLayer.features.push(location);
      }
      this.$refs.mapLocations.updateSource('LocationsSource', this.dataLayer);

      this.$refs.mapLocations.onMouseHoverChangeCursor('LocationsLayer', 'pointer');
      this.$refs.mapLocations.onMouseLeaveChangeCursor('LocationsLayer');
      this.$refs.mapLocations.onMouseClickSelectLayer('LocationsLayer', 'LocationsSource');

      setTimeout(() => {
        if (this.dataLayer.features.length > 0) {
          this.$refs.mapLocations.zoomToFitBounds(this.dataLayer, 100);
        }
      }, 500);
    },
    layerMapClick() {
      if (!this.view) {
        const locationsMapSelected = this.$refs.mapLocations.getLayerClickSelected();
        this.dataLayer.features
            .map((locationItem) => {
              if (locationItem.properties.cdFazenda === locationsMapSelected.properties.cdFazenda &&
                  locationItem.properties.cdZona === locationsMapSelected.properties.cdZona &&
                  locationItem.properties.cdTalhao === locationsMapSelected.properties.cdTalhao) {
                locationItem.properties.selected = 'true';
                const locations = locationsMapSelected.properties.cdFazenda + '-' +
                    locationsMapSelected.properties.cdZona + '-' + locationsMapSelected.properties.cdTalhao;
                this.itemSelected.location = this.locationsList.find((f) => f.name === locations);
              } else {
                locationItem.properties.selected = 'false';
              }
            });
        this.$refs.mapLocations.updateSource('LocationsSource', this.dataLayer);
      }
    },
    changeLocation(location) {
      const aux = location.name.split('-');
      this.dataLayer.features
          .map((locationItem) => {
            if (locationItem.properties.cdFazenda === aux[0] &&
                locationItem.properties.cdZona === aux[1] &&
                locationItem.properties.cdTalhao === aux[2]) {
              locationItem.properties.selected = 'true';
            } else {
              locationItem.properties.selected = 'false';
            }
          });
      this.$refs.mapLocations.updateSource('LocationsSource', this.dataLayer);
    }
  },
  computed: {
    ...mapGetters({
      weatherList: 'weatherAnalysis/weatherList',
      listAgriculture: 'agricultureCriteria/listAgriculture',
      preListAgriElemByCriteria: 'weatherAnalysis/preListAgriElemByCriteria',
      aviableCriteria: 'weatherAnalysis/aviableCriteria',
      locationsList: 'locations/locationsList',
      lengthRules: 'general/lengthRules',
      selectRule: 'general/selectRule',
      headers: 'weatherAnalysis/headers',
      formTitle: 'weatherAnalysis/formTitle',
      options: 'general/options',
      mapConfig: 'general/mapConfig',
    }),
    ...mapState({
      itemSelectedState: (state) => state.weatherAnalysis.itemSelected,
      agricultureCriteriaState: (state) => state.weatherAnalysis.agricultureCriteria
    }),
    formTitleCriteria() {
      return this.addCriteriaButton === true ?
          this.$t('weatherAnalysis.table.create') : this.$t('weatherAnalysis.table.edit');
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('weatherAnalysis/SET_ITEM_SELECTED', {data});
      }
    },
    agricultureCriteria: {
      get() {
        return this.agricultureCriteriaState;
      },
      set(data) {
        this.$store.commit('weatherAnalysis/SET_AGRICULTURE_CRITERIA_SELECTED', {data});
      }
    }
  }
};
</script>
