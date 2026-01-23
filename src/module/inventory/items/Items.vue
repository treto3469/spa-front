<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('items.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('items.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('items.table.list', {title: $t('items.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('items.table.new', {name: $t('items.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="itemsList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.itemEnabled="{ item }">
          <v-icon v-if="item.itemEnabled" class="ml-7" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.itemEnabled" class="ml-7" color="red darken-1">
            mdi-close-circle
          </v-icon>
        </template>
        <template v-slot:item.isEquipment="{ item }">
          <v-icon v-if="item.isEquipment" class="ml-7" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.isEquipment" class="ml-7" color="red darken-1">
            mdi-close-circle
          </v-icon>
        </template>
        <template v-slot:item.isFixedAsset="{ item }">
          <v-icon v-if="item.isFixedAsset" class="ml-7" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.isFixedAsset" class="ml-7" color="red darken-1">
            mdi-close-circle
          </v-icon>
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
                  {{ $t('items.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('items.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('items.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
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
                addButton ? $t('items.table.new', {name: $t('items.table.title')}) :
                    !view ? $t('items.table.edit', {name: $t('items.table.title')}) :
                        $t('items.table.view', {name: $t('items.table.title')})
              }}</span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="start">
                <v-col class="pb-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('items.fields.name')"
                      :rules="lengthRules(100)" class="required"
                      dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.code" :label="$t('items.fields.code')"
                      :rules="requireRules" class="required"
                      dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.itemGroup" :items="itemGroupList"
                      :label="$t('items.fields.itemGroup')" :rules="requireRules"
                      class="required add-buttom" dense append-outer-icon="mdi-plus"
                      item-text="name" @click:append-outer="addOrEditGroup"
                      outlined placeholder=" " return-object
                  />
                  <v-text-field
                      v-model="itemSelected.description"
                      :hint="$t('items.fields.hintDescription')"
                      :label="$t('items.fields.description')" dense
                      outlined placeholder=" "
                  />
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-checkbox
                      v-model="itemSelected.itemEnabled"
                      :label="$t('items.fields.itemEnabled')"
                  />
                  <!-- <v-checkbox :label="$t('items.fields.includeInManufacturing')"
                               class="mx-2"
                               v-model="itemSelected.includeInManufacturing"/>-->

                  <v-checkbox
                      v-model="itemSelected.isStockItem"
                      :label="$t('items.fields.isStockItem')"
                  />
                  <v-select
                      v-model="itemSelected.stockMeasurementUnit"
                      :items="unitsList | unitMeasure(['Mass', 'Volume', 'Unit'])"
                      :label="$t('items.fields.stockMeasurementUnit')"
                      :rules="requireRules" class="required"
                      dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                </v-col>
                <!--<v-col cols="6" md="6">
                    <v-text-field
                            :label="$t('items.fields.openingStock')"
                            type="number"
                            :rules="integerRule"
                            v-model="itemSelected.openingStock"
                    />
                </v-col>
                <v-col cols="6" md="6">
                    <v-text-field
                            :label="$t('items.fields.standardRate')"
                            :rules="requireRules"
                            class="required"
                            required
                            type="number"
                            v-model="itemSelected.standardRate"
                    />
                </v-col>-->
              </v-row>
              <v-row justify="start">
                <v-col class="pb-0 pt-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.shelfLifeDays" :label="$t('items.fields.shelfLifeDays')"
                      :rules="integerRule" dense
                      outlined placeholder=" " type="number"
                  />
                  <v-text-field
                      v-if="view"
                      :label="$t('items.fields.endOfLife')"
                      :value="itemSelected.endOfLife | formatDate('YYYY-MM-DD')" dense
                      outlined placeholder=" " readonly
                  />
                  <v-menu
                      v-if="!view" ref="menu1"
                      v-model="menu1" :close-on-content-click="false" max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('items.fields.endOfLife')"
                          :value="itemSelected.endOfLife | formatDate('YYYY-MM-DD')" dense
                          outlined placeholder=" " readonly required
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.endOfLife" no-title
                                   @input="menu1 = false"
                    />
                  </v-menu>
                  <v-text-field
                      v-model="itemSelected.warrantyDays" :label="$t('items.fields.warrantyDays')"
                      :rules="integerRule" dense
                      outlined placeholder=" " type="number"
                  />
                  <v-checkbox
                      v-model="itemSelected.hasNoSerial"
                      :label="$t('items.fields.hasNoSerial')"
                  />

                </v-col>
                <v-col class="pb-0 pt-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.weight"
                      :class="{'required': itemSelected.weightMeasurementUnit}"
                      :label="$t('items.fields.weight')"
                      :rules="itemSelected.weightMeasurementUnit ?
                                                        dynamicRules(['required', 'thanZero', 'integer']) : [true]"
                      dense
                      outlined placeholder=" " type="number"
                  />
                  <v-select
                      v-model="itemSelected.weightMeasurementUnit" :class="{'required': itemSelected.weight > 0}"
                      :clearable="!view"
                      :items="unitsList | unitMeasure(['Mass'])"
                      :label="$t('items.fields.weightMeasurementUnit')"
                      :rules="itemSelected.weight > 0 ? requireRules : [true]" dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                  <!--<v-select
                          :items="materials"
                          :label="$t('items.fields.defaultMaterialRequestType')"
                          item-text="name"
                          item-value="value"
                          v-model="itemSelected.defaultMaterialRequestType"
                  />-->
                  <v-checkbox v-model="itemSelected.isFixedAsset"
                              :label="$t('items.fields.isFixedAsset')"
                  />
                  <v-checkbox v-model="itemSelected.isEquipment"
                              :label="$t('items.fields.isEquipment')"
                  />
                </v-col>
              </v-row>
              <v-row v-if="itemSelected.isEquipment" justify="start">
                <v-col class="pt-0" cols="12" md="6">
                  <v-autocomplete
                      v-model="itemSelected.equipment.equipmentGroup"
                      :items="sgpa ? allEquipmentGroup : equipmentGroupList"
                      :label="$t('items.fields.equipmentGroup')"
                      :rules="selectRule" class="required"
                      dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                  <v-autocomplete
                      v-model="itemSelected.equipment.equipmentType" :items="sgpa ? allEquipmentType: equipmentTypeList"
                      :label="$t('items.fields.equipmentType')"
                      :rules="selectRule" class="required"
                      dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                  <v-autocomplete
                      v-model="itemSelected.equipment.equipmentModel"
                      :items="sgpa ? allEquipmentModel: equipmentModelList"
                      :label="$t('items.fields.equipmentModel')"
                      :rules="selectRule" class="required"
                      dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                </v-col>
                <v-col class="pt-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.equipment.measurementUnit"
                      :class="{'required': itemSelected.equipment.count > 0}" :clearable="!view"
                      :disabled="!itemSelected.useFuel"
                      :items="unitsList | unitMeasure(['Volume'])"
                      :label="$t('items.fields.measurementUnit')"
                      :rules="itemSelected.equipment.count > 0 ? requireRules : [true]" dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                  <v-text-field
                      v-model="itemSelected.equipment.count" :class="{'required': isEmpty}"
                      :disabled="!itemSelected.useFuel"
                      :label="$t('items.fields.count')"
                      :rules="isEmpty ? dynamicRules(['required', 'thanZero', 'integer']) : [true]" dense
                      outlined placeholder=" " type="number"
                  />
                  <v-text-field
                      v-model="itemSelected.equipment.brand"
                      :label="$t('items.fields.brand')" dense
                      outlined placeholder=" "
                  />
                  <v-checkbox
                      v-model="itemSelected.useFuel"
                      :label="$t('items.fields.useFuel')"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'items.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('items.dialog.save') }}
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
            {{ $t('items.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('items.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('items.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('items.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog add group-->
    <item-group :addGroup="true"/>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import ItemGroup from '@/module/inventory/item-group/ItemGroup';
import ItemPrice from '@/module/inventory/item-price/ItemPrice';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Items',
  mixins: [repeatedElement],
  components: {ItemPrice, ItemGroup, Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      menu1: false,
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
    const request = [
      this.fetchListCountry(),
      this.fetchListItems(),
      this.fetchListUnits(),
      this.fetchListItemGroup()
    ];

    if (this.sgpa) {
      request.push(this.fetchAllEquipmentType());
      request.push(this.fetchAllEquipmentModel());
      request.push(this.fetchAllEquipmentGroup());
    } else {
      request.push(this.fetchListEquipmentGroup());
      request.push(this.fetchListEquipmentType());
      request.push(this.fetchListEquipmentModel());
    }
    Promise.all(request).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      fetchListItems: 'items/fetchListItems',
      fetchListItemGroup: 'itemGroup/fetchListItemGroup',
      fetchListUnits: 'units/fetchListUnits',
      deleteItems: 'items/deleteItems',
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      reset: 'items/reset',
      fetchListCountry: 'items/fetchListCountry',
      createItems: 'items/createItems',
      editItems: 'items/editItems',
      fetchAllEquipmentGroup: 'integration/fetchAllEquipmentGroup',
      fetchAllEquipmentType: 'integration/fetchAllEquipmentType',
      fetchAllEquipmentModel: 'integration/fetchAllEquipmentModel',
      fetchListEquipmentGroup: 'equipment/fetchListEquipmentGroup',
      fetchListEquipmentType: 'equipment/fetchListEquipmentType',
      fetchListEquipmentModel: 'equipment/fetchListEquipmentModel',
    }),
    ...mapMutations({
      addOrEditGroup: 'itemGroup/addOrEdit',
      addOrEdit: 'items/addOrEdit',
      cancel: 'items/cancel'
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
      this.view = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteItems(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.itemSelected.isEquipment) {
        this.itemSelected.equipment = null;
      } else if (!this.itemSelected.equipment.useFuel) {
        this.itemSelected.equipment.measurementUnit = null;
      }
      if (!this.repeatedElement(this.itemSelected, this.itemsList, ['name', 'code'], 'items')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createItems() :
            this.editItems();
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    },
    checkStock() {
      this.itemSelected.isFixedAsset = false;
    },
    checkFixedAsset() {
      this.itemSelected.isStockItem = false;
    }
  },
  computed: {
    ...mapGetters({
      itemsList: 'items/itemsList',
      allEquipmentGroup: 'integration/allEquipmentGroup',
      allEquipmentType: 'integration/allEquipmentType',
      allEquipmentModel: 'integration/allEquipmentModel',
      equipmentGroupList: 'equipment/equipmentGroupList',
      equipmentTypeList: 'equipment/equipmentTypeList',
      equipmentModelList: 'equipment/equipmentModelList',
      countryList: 'items/countryList',
      itemGroupList: 'itemGroup/itemGroupList',
      unitsList: 'units/unitsList',
      sgpa: 'general/sgpa',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      selectRule: 'general/selectRule',
      integerRule: 'general/integerRule',
      dynamicRules: 'general/dynamicRules',
      headers: 'items/headers',
      addButton: 'items/addButton',
      materials: 'items/materials',
    }),
    ...mapState({
      editOrAddState: (state) => state.items.editOrAdd,
      itemSelectedState: (state) => state.items.itemSelected,
      addButton: (state) => state.items.addButton
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('items/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('items/SET_ITEM_SELECTED', {data});
      }
    },
    isEmpty() {
      return !_.isEmpty(this.itemSelected.equipment.measurementUnit);
    }
  }
};
</script>
<!--
<v-tabs background-color="transparent" class="elevation-5 mt-4 pb-3"
                                    color="primary" grow v-model="tab">
                                <v-tab>{{$t('items.tabs.inventory')}}</v-tab>
                                <v-tab class="d-none">{{$t('items.tabs.purchase')}}</v-tab>
                                <v-tab class="d-none">{{$t('items.tabs.sales')}}</v-tab>
                            </v-tabs>
                            <v-tabs-items v-model="tab">
                                <v-tab-item>

                                </v-tab-item>
                                <v-tab-item class="d-none">
                                    <v-row justify="start">
                                        <v-col cols="12" md="6">
                                            <v-checkbox :label="$t('items.fields.isPurchasedItem')"
                                                        class="mx-2"
                                                        v-model="itemSelected.isPurchasedItem"/>
                                            <v-select
                                                    :items="unitsList"
                                                    :label="$t('items.fields.purchaseMeasurementUnit')"
                                                    item-text="name"
                                                    return-object
                                                    v-model="itemSelected.purchaseMeasurementUnit"
                                            />
                                            <v-checkbox :label="$t('items.fields.deliveryBySupplier')"
                                                        class="mx-2"
                                                        v-model="itemSelected.deliveryBySupplier"/>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field
                                                    :label="$t('items.fields.leadTimeDays')"
                                                    type="number"
                                                    v-model="itemSelected.leadTimeDays"
                                            />
                                            <v-text-field
                                                    :label="$t('items.fields.minOrderQty')"
                                                    type="number"
                                                    v-model="itemSelected.minOrderQty"
                                            />
                                        </v-col>
                                    </v-row>
                                </v-tab-item>
                                <v-tab-item class="d-none">
                                    <v-row justify="start">
                                        <v-col cols="12" md="6">
                                            <v-autocomplete
                                                    :items="countryList"
                                                    :label="$t('items.fields.countryOfOrigin')"
                                                    color="white"
                                                    item-text="name"
                                                    item-value="name"
                                                    v-model="itemSelected.countryOfOrigin"
                                            />
                                            <v-select
                                                    :items="unitsList"
                                                    :label="$t('items.fields.saletMeasurementUnit')"
                                                    item-text="name"
                                                    return-object
                                                    v-model="itemSelected.saletMeasurementUnit"
                                            />
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field
                                                    :label="$t('items.fields.customsTariff')"
                                                    type="number"
                                                    v-model="itemSelected.customsTariff"
                                            />
                                            <v-checkbox :label="$t('items.fields.isSaleItem')"
                                                        class="mx-2"
                                                        v-model="itemSelected.isSaleItem"/>
                                            <v-checkbox :label="$t('items.fields.isSubcontractedItem')"
                                                        class="mx-2"
                                                        v-model="itemSelected.isSubcontractedItem"/>
                                        </v-col>
                                    </v-row>
                                </v-tab-item>
                            </v-tabs-items>
-->
