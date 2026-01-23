<template>
  <v-container class="enbebed-table" fluid>
    <template v-if="!view">
      <v-app-bar flat>
        <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
          {{ $t('cropsActivity.table.title') }}
        </v-toolbar-title>
        <v-row justify="center">
          <v-text-field
              v-model="search" :hide-details="true"
              :label="$t('cropsActivity.table.search')" class="search" clearable dense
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
          <span class="mr-10"> {{ $t('cropsActivity.table.list', {title: $t('cropsActivity.table.title')}) }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('cropsActivity.table.new', {name: $t('cropsActivity.table.title')}) }}
          </v-btn>
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="cropsActivityList"
            :items-per-page="10"
            :search="search"
            class="elevation-1"
        >
          <template v-slot:item.priority="{ item }">
            {{ $t('cropsActivity.select.' + item.priority) }}
          </template>
          <template v-slot:item.action="{ item }">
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
                    {{ $t('cropsActivity.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('cropsActivity.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-card>
    </template>
    <template v-else>
      <v-data-table
          :headers="headers"
          :items="cropsActivityList"
          :items-per-page="8"
          :search="searchView"
      >
        <template v-slot:item.priority="{ item }">
          {{ $t('cropsActivity.select.' + item.priority) }}
        </template>
        <template v-slot:item.action="{ item }">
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
                  {{ $t('cropsActivity.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('cropsActivity.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </template>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="800px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('cropsActivity.table.new', {name: $t('cropsActivity.table.title')}) :
                    $t('cropsActivity.table.edit', {name: $t('cropsActivity.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('cropsActivity.fields.name')" :rules="lengthRules(80)" class="required" dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.crop" :items="cropsList" :label="$t('cropsActivity.fields.crop')"
                      :rules="selectRule" append-outer-icon="mdi-plus"
                      class="required add-buttom" dense item-text="cropName" outlined
                      placeholder=" " return-object @click:append-outer="addCrops"
                  />
                  <v-autocomplete
                      v-model="itemSelected.fieldTask" :items="fieldTaskList"
                      :label="$t('cropsActivity.fields.fieldTask')" :rules="selectRule" class="required" dense
                      item-text="name"
                      outlined placeholder=" " return-object
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.priority" :clearable="true"
                      :hide-selected="true" :items="taskPriority"
                      :label="$t('cropsActivity.fields.priority')" :rules="requireRules" class="required" dense
                      item-value="value" outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.startDay"
                      :label="$t('cropsActivity.fields.startDay')"
                      :rules="dynamicRules(['required','thanZero','integer'])" class="required" dense min="0" outlined
                      placeholder=" " type="number"
                  />
                  <v-text-field
                      v-model="itemSelected.endDay" :label="$t('cropsActivity.fields.endDay')"
                      :min="itemSelected.startDay" :rules="dynamicRules(['required','thanZero','integer'])"
                      class="required" dense outlined placeholder=" " type="number"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('cropsActivity.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('cropsActivity.dialog.save') }}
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
            {{ $t('cropsActivity.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">
            {{ $t('cropsActivity.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('cropsActivity.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('cropsActivity.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--crops new-->
   <crops-modal/>
  </v-container>
</template>

<script>

import * as _ from 'lodash';
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
import CropsModal from '@/module/agriculture/crops/crops/CropsModal';

export default {
  name: 'CropsActivity',
  mixins: [repeatedElement],
  props: {
    view: {
      type: Boolean,
      default: false
    },
    searchView: {
      type: String,
      default: ''
    }
  },
  components: {CropsModal, Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      valid: false,
      dialog: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    const req = [
      this.fetchListFieldTask(),
      this.fetchListCropsActivity()
    ];
    if (this.view === false) {
      req.push(this.fetchListCrops());
      req.push(this.fetchListPhenotypes());
      req.push(this.fetchListUnits());
    }
    Promise.all(req).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListPhenotypes: 'phenotypes/fetchListPhenotypes',
      fetchListFieldTask: 'fieldTask/fetchListFieldTask',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListUnits: 'units/fetchListUnits',
      fetchListCropsActivity: 'cropsActivity/fetchListCropsActivity',
      createCropsActivity: 'cropsActivity/createCropsActivity',
      editCropsActivity: 'cropsActivity/editCropsActivity',
      deleteCropsActivity: 'cropsActivity/deleteCropsActivity',
      reset: 'cropsActivity/reset',
      addVariant: 'crops/addVariant',
      editVariant: 'crops/editVariant',
      deleteVariant: 'crops/deleteVariant',
      resetVariant: 'crops/resetVariant',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'cropsActivity/addOrEdit',
      cancel: 'cropsActivity/cancel',
    }),
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.form.reset();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteCropsActivity(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (Number.parseInt(this.itemSelected.startDay) > Number.parseInt(this.itemSelected.endDay)) {
        this.showNotify({text: this.$t('cropsActivity.notification.dayError'), type: 'error'});
        return;
      }
      const list = this.cropsActivityList.filter((f) => f.crop.id === this.itemSelected.crop.id);
      const maxDay = _.maxBy(list, 'endDay');
      if (maxDay) {
        if ((this.itemSelected.crop.cropType === 'Annual' && Number.parseInt(maxDay.endDay) >= 365) ||
            (this.itemSelected.crop.cropType === 'Biennial' && Number.parseInt(maxDay.endDay) >= 720)) {
          this.showNotify({
            text: this.$t('cropsActivity.notification.dayMaxError',
                {dayMax: this.itemSelected.crop.cropType === 'Annual' ? 365 : 720}), type: 'error'
          });
          return;
        }
      }
      if (!this.repeatedElement(this.itemSelected, list, ['name'], 'cropsActivity')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createCropsActivity(this.itemSelected) :
            this.editCropsActivity(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    },
    addCrops() {
      this.$store.commit('crops/addOrEdit');
    },
  },
  computed: {
    ...mapGetters({
      fieldTaskList: 'fieldTask/fieldTaskList',
      cropsList: 'crops/cropsList',
      unitsList: 'units/unitsList',
      taskPriority: 'cropsActivity/taskPriority',
      cropsActivityList: 'cropsActivity/cropsActivityList',
      headers: 'cropsActivity/headers',
      dynamicRules: 'general/dynamicRules',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      selectRule: 'general/selectRule',
      addButton: 'cropsActivity/addButton'
    }),
    ...mapState({
      editOrAddState: (state) => state.cropsActivity.editOrAdd,
      itemSelectedState: (state) => state.cropsActivity.itemSelected,
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('cropsActivity/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('cropsActivity/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
