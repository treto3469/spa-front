<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('farms.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('farms.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('farms.table.list', {title: $t('farms.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('farms.table.new', {name: $t('farms.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="farmList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.action="{ item }">
          <v-btn color="grey" icon @click="exportFile(item)">
            <v-icon left small>mdi-download</v-icon>
          </v-btn>
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="locationsList(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('locations.table.title') }}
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
                  {{ $t('farms.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('farms.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="800px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('farms.table.new', {name: $t('farms.table.title')}) :
                    !view ? $t('farms.table.edit', {name: $t('farms.table.title')}) :
                        $t('farms.table.view', {name: $t('farms.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="center">
                <v-col class="pb-0">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('farms.fields.name')"
                      :rules="lengthRules(80)" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.code"
                      :label="$t('farms.fields.code')"
                      :rules="dynamicRules(['required','integer'])" class="required"
                      dense outlined placeholder=" " type="number"
                  />
                </v-col>
                <v-col class="pb-0">
                  <v-text-field
                      v-model="itemSelected.description" :counter="250"
                      :hint="$t('farms.fields.hint')"
                      :label="$t('farms.fields.description')" dense
                      outlined placeholder=" "
                  />
                  <v-file-input
                      v-if="(addButton && !view)"
                      v-model="itemSelected.upload.file"
                      :label="$t('farms.fields.file')"
                      accept=".kml,.kmz,.gpx" dense outlined
                      placeholder=" " show-size @change="loadFile"
                  />
                </v-col>
              </v-row>
              <v-row v-if="listMap.length > 1 " justify="start">
                <v-col class="pa-0 mt-n4" cols="12">
                  <v-banner class="text-center">
                    {{ $t('farms.fields.mapping') }}
                  </v-banner>
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.mapping.nomeFazenda"
                      :items="listMap" :label="$t('farms.fields.nameUnit')" :rules="selectRule"
                      :hint="itemSelected.mapping.nomeFazenda ? itemSelected.mapping.nomeFazenda.val : ''"
                      persistent-hint class="required" dense item-text="name" outlined
                      placeholder=" " return-object
                  />
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.mapping.cdFazenda"
                      :items="listMap" :label="$t('farms.fields.unitCode')" :rules="selectRule"
                      :hint="itemSelected.mapping.cdFazenda ? itemSelected.mapping.cdFazenda.val : ''"
                      persistent-hint class="required" dense item-text="name" outlined
                      placeholder=" " return-object
                  />
                </v-col>
                <v-col class="py-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.mapping.areaTotal"
                      :items="listMap" :label="$t('farms.fields.areaTotal')" :rules="selectRule"
                      :hint="itemSelected.mapping.areaTotal ? itemSelected.mapping.areaTotal.val : ''"
                      persistent-hint class="required" dense item-text="name" outlined
                      placeholder=" " return-object
                  />
                </v-col>
                <v-col class="py-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.mapping.cdTalhao"
                      :items="listMap" :label="$t('farms.fields.cdTalhao')" :rules="selectRule"
                      :hint="itemSelected.mapping.cdTalhao ? itemSelected.mapping.cdTalhao.val : ''"
                      persistent-hint class="required" dense item-text="name" outlined
                      placeholder=" " return-object
                  />
                </v-col>
                <v-col class="py-0" cols="12" md="6">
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
                <v-col class="py-0" cols="12" md="6">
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
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'farms.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('farms.dialog.save') }}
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
            {{ $t('farms.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('farms.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('farms.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('farms.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--locations Dialog-->
    <locations/>
  </v-container>
</template>

<script>
import importFile from '@/mixins/importFile';
import Locations from '../locations/Locations';
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Farms',
  mixins: [repeatedElement, importFile],
  components: {Breadcrumbs, Locations},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      listMap: [],
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListFarms(),
      this.fetchListUnits(),
      this.fetchListLocationsAll()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListUnits: 'units/fetchListUnits',
      fetchListLocationsAll: 'locations/fetchListLocationsAll',
      fetchListFarms: 'farms/fetchListFarms',
      createFarms: 'farms/createFarms',
      editFarms: 'farms/editFarms',
      deleteFarms: 'farms/deleteFarms',
      reset: 'farms/reset'
    }),
    ...mapMutations({
      addOrEdit: 'farms/addOrEdit',
      cancel: 'farms/cancel',
    }),
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    viewItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.view = true;
    },
    locationsList(item) {
      this.$store.dispatch('locations/locationDialog', item);
    },
    closeView() {
      this.view = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
      this.listMap = [];
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteFarms(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.farmList, ['name', 'code'], 'farms')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createFarms(this.itemSelected) :
            this.editFarms(this.itemSelected);
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      farmList: 'farms/farmList',
      selectRule: 'general/selectRule',
      requireRules: 'general/requireRules',
      dynamicRules: 'general/dynamicRules',
      lengthRules: 'general/lengthRules',
      headers: 'farms/headers',
      addButton: 'farms/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.farms.editOrAdd,
      itemSelectedState: (state) => state.farms.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('farms/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('farms/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
