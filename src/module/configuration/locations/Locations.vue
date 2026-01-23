<template>
  <v-container fluid>
    <v-row justify="center">
      <v-dialog v-model="locationDialog" max-width="1150px" persistent scrollable>
        <v-card>
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('locations.table.list', {title: $t('locations.table.title')}) }}:
              <span style="color: blue;">"{{ farms ? farms.name : '' }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-toolbar class="elevation-0" style="height: 58px">
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEditForm(true)">
              <v-icon>mdi-plus</v-icon>
              {{ $t('locations.table.new', {name: $t('locations.table.title')}) }}
            </v-btn>
            <v-btn v-if="hasWriter" class="ml-2" small color="primary" @click="dialogImportLocationsAction">
              <v-icon>mdi-upload</v-icon>
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('locations.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-toolbar>
          <v-divider/>
          <v-data-table
              :headers="headers"
              :items="locationsList"
              :items-per-page="5"
              :search="search"
              class="elevation-1"
          >
            <template v-slot:item.action="{ item }">
              <v-btn class="text-capitalize" color="grey" outlined small tile @click="viewItem(item)">
                <v-icon left small>mdi-vector-polygon</v-icon>
                {{ $t('locations.table.area') }}
              </v-btn>
              <v-menu bottom left offset-y>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn v-bind="attrs" v-on="on" dark icon>
                    <v-icon color="grey">mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list dense min-width="150px">
                  <v-list-item v-if="hasWriter" @click="editItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-pencil</v-icon>
                      {{ $t('locations.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" :disabled="(item.state !== 'Without_use')" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('locations.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="hideLocationDialog">
              {{ $t('locations.dialog.cancel') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="900px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('locations.table.new', {name: $t('locations.table.title')}) :
                    $t('locations.table.edit', {name: $t('locations.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12" md="5">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('locations.fields.name')" :rules="lengthRules(80)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.farm" :hide-selected="true"
                      :items="farmList" :label="$t('locations.fields.farmName')"
                      :rules="requireRules" class="required"
                      dense item-text="name"
                      outlined placeholder=" " readonly return-object
                  />
                  <v-text-field
                      v-model="itemSelected.zoneCode" :counter="80"
                      :label="$t('locations.fields.zoneCode')" :rules="lengthRules(80)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.fieldCode" :counter="80"
                      :label="$t('locations.fields.fieldCode')" :rules="lengthRules(80)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.area" :label="$t('locations.fields.area')"
                      :rules="requireRules" class="required" dense
                      outlined placeholder=" " readonly suffix="ha"
                  />
                  <v-row align="center" justify="center">
                    <v-icon size="100">mdi-vector-polygon</v-icon>
                  </v-row>
                </v-col>
                <v-col cols="12" md="7">
                  <v-card :elevation="3" class="mx-auto">
                    <maps
                        ref="mapLocations"
                        :style="{minHeight:dialogMapHeight}"
                        :class="{'mapControlsPolygonDisabled': polygonAction}"
                        :draw="true" :controls="{trash: true, polygon: true}"
                        @load="loadMapComplete"
                        @onCrateEvent="setDataFormLocations"
                        @onUpdateEvent="setDataFormLocations"
                        @onDeleteEvent="setCleanDataFormLocations"
                    />
                  </v-card>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'locations.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('locations.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog view map-->
    <v-row justify="center">
      <v-dialog v-model="view" max-width="900px" persistent scrollable>
        <v-card class="mx-auto">
          <v-toolbar dense flat>
            <v-app-bar-nav-icon>
              <v-icon>mdi-vector-polygon</v-icon>
            </v-app-bar-nav-icon>
            <v-toolbar-title class="pl-0 pr-10">
              {{ $t('locations.table.area') }}
            </v-toolbar-title>
            <v-spacer/>
            <v-btn icon @click="closeView">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-toolbar>
          <v-divider class="pb-4"/>
          <v-card-text>
            <maps
                ref="mapLocationsView"
                :style="{minHeight:dialogMapHeight}"
                :class="{'mapControlsDisabled': true}"
                :controls="{trash: true, polygon: true}"
                @load="loadMapViewComplete"
            />
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog confirm deleted-->
    <v-row justify="center">
      <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">
            <v-icon class="mr-2" color="error">mdi-alert</v-icon>
            {{ $t('locations.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('locations.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('locations.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('locations.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog upload new locations-->
    <v-row justify="center">
      <v-dialog v-model="importLocationsDialog" max-width="550px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">
            {{ $t('locations.dialog.importTitle') }}
          </v-card-title>
          <v-divider/>
          <v-card-text class="pb-0">
            <v-form ref="form1" v-model="valid1">
              <v-row>
                <v-col class="pb-0">
                  <v-file-input
                      v-model="itemSelected.upload.file"
                      :label="$t('farms.fields.file')"
                      class="required" :rules="requireRules"
                      accept=".kml,.kmz,.gpx" dense outlined
                      placeholder=" " show-size @change="loadFile(true, true)"
                  />
                </v-col>
                <v-row v-if="listMap.length > 1 " justify="start">
                  <v-col class="pa-0 mt-n4" cols="12">
                    <v-banner class="text-center">
                      {{ $t('farms.fields.mapping') }}
                    </v-banner>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-select
                        v-model="itemSelected.mapping.cdTalhao"
                        :items="listMap" :label="$t('farms.fields.cdTalhao')" :rules="selectRule"
                        :hint="itemSelected.mapping.cdTalhao ? itemSelected.mapping.cdTalhao.val : ''"
                        persistent-hint class="required" dense item-text="name" outlined
                        placeholder=" " return-object
                    />
                    <v-select
                        v-model="itemSelected.mapping.descTalhao"
                        :items="listMap" :label="$t('farms.fields.descTalhao')"
                        :rules="selectRule" class="required"
                        :hint="itemSelected.mapping.descTalhao ? itemSelected.mapping.descTalhao.val : ''"
                        persistent-hint dense item-text="name"
                        outlined placeholder=" " return-object
                    />
                    <v-text-field
                        v-if="itemSelected.mapping.descTalhao.id === 0"
                        v-model="itemSelected.mapping.cdescTalhao"
                        :placeholder="$t('farms.fields.descTalhao')" :rules="requireRules"
                        class="required" dense outlined
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-select
                        v-model="itemSelected.mapping.areaTotal"
                        :items="listMap" :label="$t('farms.fields.areaTotal')" :rules="selectRule"
                        :hint="itemSelected.mapping.areaTotal ? itemSelected.mapping.areaTotal.val : ''"
                        persistent-hint class="required" dense item-text="name" outlined
                        placeholder=" " return-object
                    />
                    <v-select
                        v-model="itemSelected.mapping.cdZona"
                        :items="listMap" :label="$t('farms.fields.cdZona')" :rules="selectRule"
                        :hint="itemSelected.mapping.cdZona ? itemSelected.mapping.cdZona.val : ''"
                        persistent-hint class="required" dense item-text="name"
                        outlined placeholder=" " return-object
                    />
                    <v-text-field
                        v-if="itemSelected.mapping.cdZona.id === 0"
                        v-model="itemSelected.mapping.ccdZona"
                        :placeholder="$t('farms.fields.cdZona')" :rules="requireRules"
                        class="required" dense outlined
                    />
                  </v-col>
                </v-row>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialogImportLocationsAction">
              {{ $t('locations.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile :disabled="!valid1" @click="importLocations">
              {{ $t('locations.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import * as turf from '@turf/turf';
import Maps from '@/components/Map';
import importFile from '@/mixins/importFile';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Locations',
  mixins: [repeatedElement, importFile],
  components: {Maps},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      valid1: false,
      dialog: false,
      firstLoad: true,
      oldStateItem: {},
      dataLayerView: false,
      polygonAction: false,
      listMap: [],
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.reset();
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      createLocations: 'locations/createLocations',
      editLocations: 'locations/editLocations',
      deleteLocations: 'locations/deleteLocations',
      importLocations: 'locations/importLocations',
      locationDialogAction: 'locations/locationDialog',
      reset: 'locations/reset'
    }),
    ...mapMutations({
      addOrEdit: 'locations/addOrEdit',
      dialogImportLocations: 'locations/dialogImportLocations',
      cancel: 'locations/cancel',
    }),
    editItem(item) {
      this.itemSelected = item;
      this.editOrAdd = true;
      this.oldStateItem = {...item};
      if (!this.firstLoad) {
        const layers = {
          type: 'FeatureCollection',
          features: this.dataLayer.features.filter((f) => f.id !== this.itemSelected.id)
        };
        this.$refs.mapLocations.map.getSource('LocationsSource').setData(layers);
        this.$refs.mapLocations.addGeoJsonToDraw(JSON.parse(this.itemSelected.location));
      }
    },
    viewItem(item) {
      this.view = true;
      this.item = item;
      if (this.dataLayerView) {
        this.loadMapViewComplete();
      }
    },
    closeView() {
      if (!this.view) {
        this.$refs.form.reset();
        this.cancel(this.oldStateItem);
        this.$refs.mapLocations.deleteAllDrawTool();
        this.polygonAction = false;
      } else {
        this.view = false;
      }
    },
    hideLocationDialog() {
      this.locationDialogAction(null);
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteLocations(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      const geeLocation = JSON.parse(this.itemSelected.location);
      geeLocation.features[0].properties = {
        areaTotal: this.itemSelected.area,
        cdFazenda: this.itemSelected.farm.code,
        cdTalhao: this.itemSelected.fieldCode,
        cdZona: this.itemSelected.zoneCode,
        nomeFazenda: this.itemSelected.farm.name,
        descTalhao: this.itemSelected.name
      };
      this.itemSelected.location = JSON.stringify(geeLocation);
      if (!this.repeatedElement(this.itemSelected, this.locationsList, ['name'], 'locations')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createLocations(this.itemSelected) :
            this.editLocations(this.itemSelected);
        setTimeout(() => {
          this.$refs.form.reset();
          this.$refs.mapLocations.deleteAllDrawTool();
          this.polygonAction = false;
        }, 1000);
      }
    },
    loadMapViewComplete() {
      const layers = JSON.parse(JSON.stringify(this.dataLayer));
      if (this.item) {
        const selected = layers.features.find((f) => f.id === this.item.id);
        selected.properties.selected = 'true';
      }
      this.$refs.mapLocationsView.map.getSource('LocationsSource').setData(layers);
      if (!this.dataLayerView) {
        this.$refs.mapLocationsView.map.resize();
      }
      this.dataLayerView = true;
    },
    loadMapComplete() {
      if (this.firstLoad && this.itemSelected.id !== '') {
        const layers = {
          type: 'FeatureCollection',
          features: this.dataLayer.features.filter((f) => f.id !== this.itemSelected.id)
        };
        this.$refs.mapLocations.map.getSource('LocationsSource').setData(layers);
        this.$refs.mapLocations.addGeoJsonToDraw(JSON.parse(this.itemSelected.location));
      } else {
        this.$refs.mapLocations.map.getSource('LocationsSource').setData(this.dataLayer);
      }
      this.firstLoad = false;
      this.$refs.mapLocations.map.resize();
    },
    addOrEditForm() {
      this.addOrEdit();
      this.itemSelected.farm = this.farms;
      if (!this.firstLoad) {
        this.$refs.mapLocations.map.getSource('LocationsSource').setData(this.dataLayer);
      }
    },
    setDataFormLocations(e) {
      this.itemSelected.location = JSON.stringify({type: 'FeatureCollection', features: e.features});
      this.itemSelected.area = (turf.area(e.features[0]) / 10000).toFixed(3);
      this.itemSelected.measurementUnit = this.defaultUnit;
      this.polygonAction = true;
    },
    setCleanDataFormLocations() {
      this.itemSelected.location = null;
      this.itemSelected.area = null;
      this.polygonAction = false;
    },
    dialogImportLocationsAction() {
      this.dialogImportLocations();
      this.listMap = [];
    }
  },
  computed: {
    ...mapGetters({
      unitsList: 'units/unitsList',
      locationsList: 'locations/locationsList',
      headers: 'locations/headers',
      addButton: 'locations/addButton',
      farms: 'locations/farms',
      locationDialog: 'locations/locationDialog',
      importLocationsDialog: 'locations/importLocationsDialog',
      farmList: 'farms/farmList',
      mapConfig: 'general/mapConfig',
      lengthRules: 'general/lengthRules',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
    }),
    ...mapState({
      editOrAddState: (state) => state.locations.editOrAdd,
      itemSelectedState: (state) => state.locations.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('locations/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('locations/SET_ITEM_SELECTED', {data});
      }
    },
    dataLayer() {
      const layers = {type: 'FeatureCollection', features: []};
      this.locationsList.forEach((l) => layers.features.push({...JSON.parse(l.location).features[0], id: l.id}));
      return layers;
    },
    dialogMapHeight: () => (window.innerHeight - 250) + 'px',
    defaultUnit() {
      return this.unitsList.find((f) => f.code === 'ha');
    }
  },
};
</script>
