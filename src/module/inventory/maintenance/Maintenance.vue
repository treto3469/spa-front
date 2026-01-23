<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('maintenance.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('maintenance.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('maintenance.table.list', {title: $t('maintenance.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('maintenance.table.new', {name: $t('maintenance.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="maintenanceList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.initDate="{ item }">
          <label> {{ item.initDate | formatDate('YYYY-MM-DD') }}</label>
        </template>
        <template v-slot:item.endDate="{ item }">
          <label> {{ item.endDate | formatDate('YYYY-MM-DD') }}</label>
        </template>
        <template v-slot:item.action="{ item }">
          <v-menu bottom left offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn v-bind="attrs" v-on="on" dark icon>
                <v-icon color="grey">mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list dense min-width="150px">
              <v-list-item @click="viewItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-eye</v-icon>
                  {{ $t('maintenance.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('maintenance.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('maintenance.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="650px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10"> {{
                addButton ? $t('maintenance.table.new', {name: $t('maintenance.table.title')}) :
                    !view ? $t('maintenance.table.edit', {name: $t('maintenance.table.title')}) :
                        $t('maintenance.table.view', {name: $t('maintenance.table.title')})
              }}</span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="start">
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.asset" :items="assetList"
                      :label="$t('maintenance.fields.asset')"
                      :rules="selectRule" class="required"
                      dense item-text="name"
                      outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="itemSelected.cropCycle" :clearable="!view"
                      :items="cropCycleList"
                      :label="$t('maintenance.fields.cropCycle')" dense item-text="title"
                      outlined placeholder=" " return-object
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-if="view"
                      :label="$t('maintenance.fields.initDate')"
                      :value="itemSelected.initDate | formatDate('YYYY-MM-DD')" class="required" dense
                      outlined placeholder=" "
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu1" :close-on-content-click="true"
                      max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on" :label="$t('maintenance.fields.initDate')"
                          :rules="requireRules"
                          :value="itemSelected.initDate | formatDate('YYYY-MM-DD')" class="required" dense
                          outlined placeholder=" " readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.initDate" :max="itemSelected.endDate"
                                   no-title
                                   @input="menu1 = false"
                    />
                  </v-menu>
                  <v-text-field
                      v-if="view"
                      :label="$t('maintenance.fields.endDate')"
                      :value="itemSelected.endDate | formatDate('YYYY-MM-DD')" class="required" dense
                      outlined placeholder=" "
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu2" :close-on-content-click="true"
                      max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on" :label="$t('maintenance.fields.endDate')"
                          :rules="requireRules"
                          :value="itemSelected.endDate | formatDate('YYYY-MM-DD')" class="required"
                          dense outlined placeholder=" " readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.endDate" :min="itemSelected.initDate"
                                   no-title
                                   @input="menu2 = false"
                    />
                  </v-menu>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'maintenance.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('maintenance.dialog.save') }}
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
            {{ $t('maintenance.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('maintenance.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('maintenance.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('maintenance.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import moment from 'moment';
import Breadcrumbs from '@/components/Breadcrumbs';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Maintenance',
  components: {Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      view: false,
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
    Promise.all([
      this.fetchListMaintenance(),
      this.fetchListAsset(),
      this.fetchListCropCycle()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCropCycle: 'cropCycle/fetchListCropCycle',
      fetchListAsset: 'asset/fetchListAsset',
      fetchListMaintenance: 'maintenance/fetchListMaintenance',
      createMaintenance: 'maintenance/createMaintenance',
      editMaintenance: 'maintenance/editMaintenance',
      deleteMaintenance: 'maintenance/deleteMaintenance',
      reset: 'maintenance/reset',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'maintenance/addOrEdit',
      cancel: 'maintenance/cancel',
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
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.form.reset();
      this.view = false;
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteMaintenance(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      const list = this.maintenanceList.filter((f) => f.asset.id === this.itemSelected.asset.id);
      const repeated = list.find((d) => moment(this.itemSelected.initDate).isBetween(d.initDate, d.endDate));
      if (repeated === undefined) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createMaintenance(this.itemSelected) :
            this.editMaintenance(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      } else {
        this.showNotify({text: this.$t('maintenance.notification.dateBetween'), type: 'error'});
      }
    }
  },
  computed: {
    ...mapGetters({
      cropCycleList: 'cropCycle/cropCycleList',
      assetList: 'asset/assetList',
      maintenanceList: 'maintenance/maintenanceList',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      headers: 'maintenance/headers',
      addButton: 'maintenance/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.maintenance.editOrAdd,
      itemSelectedState: (state) => state.maintenance.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('maintenance/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('maintenance/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
