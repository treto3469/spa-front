<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('soilAnalysis.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('soilAnalysis.table.search')" class="search" clearable dense
            full-width prepend-inner-icon="mdi-magnify"
            rounded single-line solo
        />
      </v-row>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('soilAnalysis.table.list', {title: $t('soilAnalysis.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('soilAnalysis.table.new', {name: $t('soilAnalysis.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="soilList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.resultDateTime="{ item }">
          <label> {{ item.resultDateTime | formatDate }}</label>
        </template>
        <template v-slot:item.action="{ item }">
          <v-menu bottom left offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn v-bind="attrs" v-on="on" dark icon>
                <v-icon color="grey">mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list dense min-width="150px">
              <!--<v-list-item @click="viewItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-eye</v-icon>
                  {{ $t('soilAnalysis.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>-->
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('soilAnalysis.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('soilAnalysis.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="1020px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10"> {{
                addButton ? $t('soilAnalysis.table.new', {name: $t('soilAnalysis.table.title')}) :
                    !view ? $t('soilAnalysis.table.edit', {name: $t('soilAnalysis.table.title')}) :
                        $t('soilAnalysis.table.view', {name: $t('soilAnalysis.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('soilAnalysis.fields.name')" :rules="lengthRules(80)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.invoiceNumber"
                      :label="$t('soilAnalysis.fields.invoiceNumber')" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-if="view"
                      :label="$t('soilAnalysis.fields.collectionDateTime')"
                      :value="itemSelected.collectionDateTime | formatDate('DD/MM/YYYY')" dense outlined placeholder=" "
                  />
                  <VuetifyDateTime
                      v-if="!view"
                      v-model="itemSelected.collectionDateTime"
                      :label="$t('soilAnalysis.fields.collectionDateTime')"
                      v-bind:options="options"/>
                  <v-text-field
                      v-if="view"
                      :label="$t('soilAnalysis.fields.laboratoryTestingDateTime')"
                      :value="itemSelected.laboratoryTestingDateTime | formatDate('DD/MM/YYYY')" dense outlined
                      placeholder=" "
                  />
                  <VuetifyDateTime
                      v-if="!view"
                      v-model="itemSelected.laboratoryTestingDateTime"
                      :label="$t('soilAnalysis.fields.laboratoryTestingDateTime')"
                      v-bind:options="options"/>
                  <v-text-field
                      v-if="view"
                      :label="$t('soilAnalysis.fields.resultDateTime')"
                      :value="itemSelected.resultDateTime | formatDate('DD/MM/YYYY')" dense outlined placeholder=" "
                  />
                  <VuetifyDateTime
                      v-if="!view"
                      v-model="itemSelected.resultDateTime"
                      :label="$t('soilAnalysis.fields.resultDateTime')"
                      v-bind:options="options"/>
                  <v-file-input
                      :label="$t('soilAnalysis.fields.attachment')"
                      v-model="itemSelected.file"
                      dense outlined clearable show-size
                      :placeholder="itemSelected.attachment ?
                                    `${itemSelected.attachment}.${itemSelected.attachmentType}` : ' '"
                      :append-outer-icon="itemSelected.attachment ? 'mdi-download' : ''"
                      :append-icon="itemSelected.attachment ? 'mdi-delete' : ''"
                      @click:append-outer="downloadFile()"
                      @click:append="deleteFile"
                  />
                  <v-textarea
                      v-model="itemSelected.comments"
                      :hint="$t('soilAnalysis.fields.hint')"
                      :label="$t('soilAnalysis.fields.comments')" auto-grow
                      dense outlined placeholder=" " rows="2"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <maps
                      ref="mapLocations"
                      :draw="true"
                      :style="{minHeight:'450px'}"
                      :class="{'mapControlsDisabled': view}"
                      :controls="{trash: true, point: true}"
                      @load="loadMapComplete"
                  />
                </v-col>
              </v-row>
              <v-row class="ml-n6 mr-n6" justify="center">
                <v-col class="pa-0">
                  <v-data-table v-if="showTable" ref="table"
                                :headers="headersCriteria" :items="itemSelected.soilAnalysisCriteriaList"
                                :items-per-page="5" dense>
                    <template v-slot:item.action="{ item }">
                      <v-icon v-if="hasWriter" class="mr-2" small
                              @click="editItemCriteria(item)"> mdi-pencil
                      </v-icon>
                      <v-icon v-if="hasWriter" small
                              @click="deleteItemCriteria(item)">mdi-delete
                      </v-icon>
                    </template>
                    <template v-slot:top>
                      <v-dialog v-model="dialogCriteria" max-width="500px" persistent scrollable>
                        <template v-slot:activator="{ on }">
                          <v-btn v-if="(hasWriter && !view)" v-on="on" class="mt-2 ml-6" color="primary" small>
                            <v-icon>mdi-plus</v-icon>
                            {{ $t('soilAnalysis.table.newCriteria') }}
                          </v-btn>
                        </template>
                        <v-card>
                          <v-card-title small>
                            <v-icon v-if="addCriteriaButton" class="mr-2">mdi-plus-box
                            </v-icon>
                            <v-icon v-if="(!addCriteriaButton && !view)" class="mr-2">
                              mdi-pencil-box
                            </v-icon>
                            <span class="mr-10">{{
                                addCriteriaButton ?
                                    $t('soilAnalysis.table.new', {name: $t('soilAnalysis.table.newCriteria')}) :
                                    $t('soilAnalysis.table.edit', {name: $t('soilAnalysis.table.newCriteria')})
                              }}</span>
                          </v-card-title>
                          <v-divider class="pb-4"/>
                          <v-card-text class="pb-0">
                            <v-form ref="form1" v-model="valid1">
                              <v-row justify="space-around">
                                <v-col cols="12" md="6">
                                  <v-autocomplete
                                      v-model="agricultureCriteria.agricultureAnalysisCriteria"
                                      :items="availableCriteria"
                                      :label="$t('soilAnalysis.table.name')" clearable
                                      dense
                                      item-text="name" outlined placeholder=" "
                                      return-object
                                  />
                                  <v-text-field
                                      v-model="agricultureCriteria.value"
                                      :label="$t('soilAnalysis.table.value')" dense
                                      outlined
                                      placeholder=" " type="number"
                                  />
                                </v-col>
                                <v-col cols="12" md="6">
                                  <v-text-field
                                      v-model="agricultureCriteria.minimumPermissibleValue"
                                      :label="$t('soilAnalysis.table.min')" dense
                                      outlined
                                      placeholder=" " type="number"
                                  />
                                  <v-text-field
                                      v-model="agricultureCriteria.maximumPermissibleValue"
                                      :label="$t('soilAnalysis.table.max')" dense
                                      outlined
                                      placeholder=" " type="number"
                                  />
                                </v-col>
                              </v-row>
                            </v-form>
                          </v-card-text>
                          <v-divider/>
                          <v-card-actions class="card-action">
                            <v-spacer/>
                            <v-btn class="mr-2" color="grey" outlined small tile
                                   @click="close">
                              {{ $t('soilAnalysis.dialog.cancel') }}
                            </v-btn>
                            <v-btn :disabled="!valid1" class="px-5" color="primary"
                                   small tile @click="saveItem">
                              {{ $t('soilAnalysis.dialog.save') }}
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-dialog>
                    </template>
                  </v-data-table>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'soilAnalysis.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('soilAnalysis.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog confirm deleted-->
    <v-row justify="center">
      <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">
            <v-icon class="mr-2" color="error">mdi-alert</v-icon>
            {{ $t('soilAnalysis.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('soilAnalysis.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('soilAnalysis.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('soilAnalysis.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import {saveAs} from 'file-saver';
import Maps from '@/components/Map';
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import VuetifyDateTime from '@/components/VuetifyDateTime.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'SoilAnalysis',
  mixins: [repeatedElement],
  components: {
    Maps,
    Breadcrumbs,
    VuetifyDateTime
  },
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      valid1: false,
      dialog: false,
      dialogCriteria: false,
      addCriteriaButton: true,
      dataLayer: {},
      oldStateItem: {},
      oldStateCriteria: {},
      server: process.env.VUE_APP_BACK_API,
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListLocations(),
      this.fetchListSoilAnalysis(),
      this.fetchListAgricultureCriteria()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListAgricultureCriteria: 'agricultureCriteria/fetchListAgricultureCriteria',
      fetchListLocations: 'locations/fetchListLocations',
      fetchListSoilAnalysis: 'soilAnalysis/fetchListSoilAnalysis',
      createSoilAnalysis: 'soilAnalysis/createSoilAnalysis',
      editSoilAnalysis: 'soilAnalysis/editSoilAnalysis',
      deleteSoilAnalysis: 'soilAnalysis/deleteSoilAnalysis',
      deleteFile: 'soilAnalysis/deleteFile',
      reset: 'soilAnalysis/reset',
      addCriteria: 'soilAnalysis/addCriteria',
      editCriteria: 'soilAnalysis/editCriteria',
      deleteCriteria: 'soilAnalysis/deleteCriteria',
      resetCriteria: 'soilAnalysis/resetCriteria',
    }),
    ...mapMutations({
      addOrEdit: 'soilAnalysis/addOrEdit',
      cancel: 'soilAnalysis/cancel',
    }),
    editItem(item) {
      delete item.file;
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = {...item};
      setTimeout(() =>
          this.$refs.mapLocations.addGeoJsonToDraw(JSON.parse(this.itemSelected.location)), 250);
    },
    viewItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = {...item};
      this.view = true;
      setTimeout(() =>
          this.$refs.mapLocations.addGeoJsonToDraw(JSON.parse(this.itemSelected.location)), 250);
    },
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.mapLocations.deleteAllDrawTool();
      this.$refs.form.reset();
      this.view = false;
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteSoilAnalysis(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.itemSelected.location = this.$refs.mapLocations.getLocationsDrawn();
      if (!this.repeatedElement(this.itemSelected, this.soilList, ['name'], 'soilAnalysis')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createSoilAnalysis() :
            this.editSoilAnalysis();
        setTimeout(() => {
          this.$refs.form.reset();
          this.$refs.mapLocations.deleteAllDrawTool();
        }, 1000);
      }
    },
    loadMapComplete() {
      const dataLayer = {type: 'FeatureCollection', features: []};
      this.locationsList.forEach((l) => dataLayer.features.push(JSON.parse(l.location).features[0]));
      this.$refs.mapLocations.map.getSource('LocationsSource').setData(dataLayer);
      this.$refs.mapLocations.map.resize();
    },
    // criteria
    saveItem() {
      this.dialogCriteria = false;
      if (this.addCriteriaButton) {
        this.addCriteria();
      }
      this.resetCriteria();
      this.addCriteriaButton = true;
      this.oldStateCriteria = {};
    },
    editItemCriteria(item) {
      this.dialogCriteria = true;
      this.addCriteriaButton = false;
      this.oldStateCriteria = JSON.parse(JSON.stringify(item));
      this.agricultureCriteria = item;
    },
    deleteItemCriteria(item) {
      this.deleteCriteria(item);
    },
    close() {
      if (!this.addCriteriaButton) {
        this.editCriteria(this.oldStateCriteria);
      }
      this.dialogCriteria = false;
      this.addCriteriaButton = true;
      this.resetCriteria();
      this.$refs.form1.reset();
    },
    // download
    downloadFile() {
      saveAs(
          `${this.server}/api/attachments/Analysis/${this.itemSelected.attachmentType}/${this.itemSelected.attachment}`
          , 'test'
      );
    }
  },
  computed: {
    ...mapGetters({
      locationsList: 'locations/locationsList',
      headers: 'soilAnalysis/headers',
      soilList: 'soilAnalysis/soilList',
      addButton: 'soilAnalysis/addButton',
      showTable: 'soilAnalysis/showTable',
      headersCriteria: 'soilAnalysis/headersCriteria',
      listAgriculture: 'agricultureCriteria/listAgriculture',
      options: 'general/options',
      mapConfig: 'general/mapConfig',
      lengthRules: 'general/lengthRules',
    }),
    ...mapState({
      editOrAddState: (state) => state.soilAnalysis.editOrAdd,
      itemSelectedState: (state) => state.soilAnalysis.itemSelected,
      agricultureCriteriaState: (state) => state.soilAnalysis.agricultureCriteria
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('soilAnalysis/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('soilAnalysis/SET_ITEM_SELECTED', {data});
      }
    },
    agricultureCriteria: {
      get() {
        return this.agricultureCriteriaState;
      },
      set(data) {
        this.$store.commit('soilAnalysis/SET_AGRICULTURE_CRITERIA_SELECTED', {data});
      }
    },
    availableCriteria() {
      return this.listAgriculture.filter((o) => o.criteriaTypeList.indexOf('Soil') !== -1);
    }
  }
};
</script>
