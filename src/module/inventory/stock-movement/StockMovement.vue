<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('stockMovement.table.titleInventory') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="searchInventory" :hide-details="true"
            :label="$t('stockMovement.table.search')" class="search" clearable dense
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
        <span class="mr-10">
          {{ $t('stockMovement.table.list', {title: $t('stockMovement.table.titleInventory')}) }}
        </span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('stockMovement.table.new', {name: $t('stockMovement.table.title')}) }}
        </v-btn>
        <v-spacer/>
        <v-btn class="mr-2 elevation-2" color="grey" outlined small tile @click="stockMoveView = true">
          <v-icon class="mr-2">mdi-view-list</v-icon>
          <span> {{ $t('stockMovement.table.title') }}</span>
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headersInventory"
          :items="inventoryList"
          :search="searchInventory"
          class="elevation-1"
      >
        <template v-slot:item.valuationRate="{ item }">
          <currency-input class="currency-disabled" :value="item.valuationRate"/>
        </template>
        <template v-slot:item.stockValue="{ item }">
          <currency-input class="currency-disabled" :value="item.stockValue"/>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="900px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">{{
                addButton ? $t('stockMovement.table.new', {name: $t('stockMovement.table.title')}) :
                    !view ? $t('stockMovement.table.edit', {name: $t('stockMovement.table.title')}) :
                        $t('stockMovement.table.view', {name: $t('stockMovement.table.title')})
              }}</span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="start">
                <v-col class="pb-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.maintenance" :clearable="!view"
                      :items="maintenance"
                      :label="$t('stockMovement.fields.maintenance')"
                      dense item-text="name1"
                      item-value="id" outlined
                      placeholder=" " return-object @change="ruleChoose(true)"
                  />
                  <v-select
                      v-model="itemSelected.projectTask" :clearable="!view"
                      :items="projectsTasks"
                      :label="$t('stockMovement.fields.projectTask')"
                      dense item-text="name1"
                      item-value="id" outlined
                      placeholder=" " return-object @change="ruleChoose(false)"
                  />
                  <v-text-field
                      v-model="itemSelected.remarks"
                      :label="$t('stockMovement.fields.remarks')" dense
                      outlined placeholder=" "
                  />
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-text-field
                      v-if="view" :label="$t('stockMovement.fields.postingDate')"
                      :rules="requireRules"
                      :value="itemSelected.postingDate | formatDate('YYYY-MM-DD')" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu1" :close-on-content-click="false" max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('stockMovement.fields.postingDate')"
                          :rules="requireRules"
                          :value="itemSelected.postingDate | formatDate('YYYY-MM-DD')" class="required" dense
                          outlined placeholder=" " readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.postingDate" :max="maxDays" no-title
                                   @input="menu1 = false"
                    />
                  </v-menu>
                  <v-select
                      v-model="itemSelected.purposeType" :items="purposeType"
                      :label="$t('stockMovement.fields.purposeType')"
                      :rules="requireRules" class="required"
                      dense item-text="text"
                      item-value="value" outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row class="full-width-table" justify="start">
                <detail-movement :view="view"/>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'stockMovement.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('stockMovement.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog inventory-->
    <v-row justify="center">
      <v-dialog v-model="stockMoveView" max-width="1100px" persistent scrollable>
        <v-card>
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
             {{ $t('stockMovement.table.list', {title: $t('stockMovement.table.title')}) }}
            </span>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true"
                :label="$t('stockMovement.table.search')" class="search"
                clearable dense outlined prepend-inner-icon="mdi-magnify"
                rounded single-line
            />
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-data-table
              :headers="headers"
              :items="stockMovementList"
              :search="search"
              class="elevation-1"
          >
            <template v-slot:item.postingDate="{ item }">
              <label> {{ item.postingDate | formatDate('YYYY-MM-DD HH:MM') }}</label>
            </template>
            <template v-slot:item.purposeType="{ item }">
              <label> {{ $t('stockMovement.select.' + item.purposeType) }}</label>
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
                      {{ $t('stockMovement.table.view', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="stockMoveView = false">
              {{ $t('general.dialog.close') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import moment from 'moment';
import DetailMovement from './DetailMovement';
import Breadcrumbs from '@/components/Breadcrumbs';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'StockMovement',
  components: {
    DetailMovement,
    Breadcrumbs
  },
  data() {
    return {
      item: '',
      search: '',
      searchInventory: '',
      view: false,
      valid: false,
      dialog: false,
      stockMoveView: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListStockMovement(),
      this.fetchListMaintenance(),
      this.fetchListItems(),
      this.fetchListWarehouse(),
      this.fetchListUnits(),
      this.fetchListProjectTasks(),
      this.fetchInventoryList()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchInventoryList: 'items/fetchInventoryList',
      fetchListItems: 'items/fetchListItems',
      fetchListWarehouse: 'warehouse/fetchListWarehouse',
      fetchListUnits: 'units/fetchListUnits',
      fetchListProjectTasks: 'projectsTask/fetchListProjectTasks',
      fetchListMaintenance: 'maintenance/fetchListMaintenance',
      fetchListStockMovement: 'stockMovement/fetchListStockMovement',
      createStockMovement: 'stockMovement/createStockMovement',
      editStockMovement: 'stockMovement/editStockMovement',
      deleteStockMovement: 'stockMovement/deleteStockMovement',
      reset: 'stockMovement/reset'
    }),
    ...mapMutations({
      addOrEdit: 'stockMovement/addOrEdit',
      cancel: 'stockMovement/cancel',
    }),
    viewItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.view = true;
    },
    closeView() {
      this.view = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
    },
    save() {
      this.showLoading();
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createStockMovement(this.itemSelected) :
          this.editStockMovement(this.itemSelected);
      setTimeout(() => this.$refs.form.resetValidation(), 1000);
    },
    ruleChoose(x) {
      x ? this.itemSelected.projectTask = null : this.itemSelected.maintenance = null;
    }
  },
  computed: {
    ...mapGetters({
      inventoryList: 'items/inventoryList',
      projectTaskList: 'projectsTask/projectTaskListAll',
      maintenanceList: 'maintenance/maintenanceList',
      stockMovementList: 'stockMovement/stockMovementList',
      requireRules: 'general/requireRules',
      headers: 'stockMovement/headers',
      headersInventory: 'stockMovement/headersInventory',
      purposeType: 'stockMovement/purposeType',
      addButton: 'stockMovement/addButton',
      defaultCurrency: 'general/defaultCurrency',
    }),
    ...mapState({
      editOrAddState: (state) => state.stockMovement.editOrAdd,
      itemSelectedState: (state) => state.stockMovement.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('stockMovement/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('stockMovement/SET_ITEM_SELECTED', {data});
      }
    },
    maintenance() {
      return this.maintenanceList.map((x) => {
        return {
          ...x, name1: `${x.asset.item.name}
                        ${this.$i18n.t('stockMovement.text.of')} ${moment(x.initDate).format('DD/MM/YYYY')}
                        ${this.$i18n.t('stockMovement.text.to')} ${moment(x.endDate).format('DD/MM/YYYY')}`
        };
      });
    },
    projectsTasks() {
      return this.projectTaskList.map((x) => {
        return {
          ...x,
          name1: `${x.title} --> ${x.project.name}`
        };
      });
    },
    disableSave() {
      if (!this.valid) {
        return true;
      } else {
        return !(this.itemSelected.stockMovementDetailList.length > 0);
      }
    },
    maxDays() {
      if (this.itemSelected.maintenance) {
        return new Date(this.itemSelected.maintenance.endDate).toISOString();
      } else {
        return '';
      }
    }
  }
};
</script>
