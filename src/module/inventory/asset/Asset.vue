<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('asset.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('asset.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('asset.table.list', {title: $t('asset.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('asset.table.new', {name: $t('asset.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="assetList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.purchaseDate="{ item }">
          <label> {{ item.purchaseDate | formatDate('YYYY-MM-DD') }}</label>
        </template>
        <template v-slot:item.assetOwner="{ item }">
          <label> {{ $t('asset.select.' + item.assetOwner) }}</label>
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
                  {{ $t('asset.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('asset.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('asset.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="750px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('asset.table.new', {name: $t('asset.table.title')}) :
                    !view ? $t('asset.table.edit', {name: $t('asset.table.title')}) :
                        $t('asset.table.view', {name: $t('asset.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="start">
                <v-col class="pb-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('asset.fields.name')" :rules="lengthRules(100)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.assetOwner" :items="assetOwner"
                      :label="$t('asset.fields.assetOwner')" :rules="requireRules"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.serialNo"
                      :label="$t('asset.fields.serialNo')" :rules="requireRules"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-if="view" :label="$t('asset.fields.purchaseDate')"
                      :rules="requireRules"
                      :value="itemSelected.purchaseDate | formatDate('YYYY-MM-DD')" class="required"
                      dense outlined placeholder=" " readonly
                  />
                  <v-menu
                      v-if="!view" ref="menu1"
                      v-model="menu1"
                      :close-on-content-click="true" max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on" :label="$t('asset.fields.purchaseDate')"
                          :rules="requireRules"
                          :value="itemSelected.purchaseDate | formatDate('YYYY-MM-DD')" class="required" dense
                          outlined placeholder=" " readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.purchaseDate"
                                   :max="new Date().toISOString().substr(0, 10)"
                                   no-title @input="menu1 = false"
                    />
                  </v-menu>
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.address" :items="addressList"
                      :label="$t('asset.fields.address')"
                      class="required add-buttom" dense
                      append-outer-icon="mdi-plus"
                      @click:append-outer="addOrEditAddress"
                      item-text="name" outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="itemSelected.item" :items="itemsListF"
                      :label="$t('asset.fields.item')" :rules="requireRules"
                      class="required" dense
                      item-text="name"
                      outlined placeholder=" " return-object
                  />
                  <v-autocomplete
                      v-if="itemSelected.item.isEquipment" v-model="itemSelected.code"
                      :items="allEquipmentsF" :label="$t('asset.fields.code')" dense
                      item-text="code"
                      item-value="code"
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-if="!itemSelected.item.isEquipment" v-model="itemSelected.code"
                      :label="$t('asset.fields.code')" dense
                      outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row class="full-width-table" justify="center">
                <v-data-table
                    :calculate-widths="true"
                    :headers="headersFull"
                    :items="itemSelected.fuelConsumptionList"
                    class="flex">
                  <template v-slot:item.registrationDate="{ item }">
                    <label> {{ item.registrationDate | formatDate('YYYY-MM-DD') }}</label>
                  </template>
                  <template v-slot:item.action="{ item }">
                    <v-icon v-if="!view" class="mr-2" small @click="editItemCriteria(item)">
                      mdi-pencil
                    </v-icon>
                    <v-icon v-if="!view" small @click="deleteCriteria(item)">
                      mdi-delete
                    </v-icon>
                  </template>
                  <template v-slot:top>
                    <v-dialog v-model="dialog1" max-width="450px" persistent scrollable>
                      <template v-slot:activator="{ on }">
                        <v-btn v-if="!view" v-on="on" class="mt-2 px-7 mx-2"
                               color="primary" small>
                          <v-icon>mdi-plus</v-icon>
                          {{ $t('asset.table.new', {name: ''}) }}
                        </v-btn>
                      </template>
                      <v-card>
                        <v-card-title small>
                          <v-icon v-if="addButton" class="mr-2">
                            mdi-plus-box
                          </v-icon>
                          <v-icon v-if="(!addButton && !view)" class="mr-2">
                            mdi-pencil-box
                          </v-icon>
                          <span class="mr-10">
                                                        {{
                              addCriteriaButton ?
                                  $t('asset.table.new', {name: ''}) :
                                  $t('asset.table.edit', {name: ''})
                            }}
                                                    </span>
                        </v-card-title>
                        <v-divider/>
                        <v-card-text class="pb-0">
                          <v-form ref="formModal" v-model="valid1">
                            <v-row>
                              <v-col cols="12">
                                <v-text-field
                                    v-model="fuelConsumption.count"
                                    :label="$t('asset.table.count')" :rules="requireRules"
                                    class="required" dense
                                    outlined
                                    placeholder=" " type="number"
                                />
                                <v-select
                                    v-model="fuelConsumption.measurementUnit"
                                    :items="unitsList | unitMeasure(['Volume'])"
                                    :label="$t('asset.fields.measurementUnit')" :rules="requireRules"
                                    class="required" dense
                                    item-text="name"
                                    outlined placeholder=" "
                                    return-object
                                />
                                <v-menu
                                    ref="menu1"
                                    v-model="menu3" :close-on-content-click="true"
                                    max-width="290px"
                                    min-width="290px" offset-y
                                    transition="scale-transition">
                                  <template v-slot:activator="{ on }">
                                    <v-text-field
                                        v-on="on"
                                        :label="$t('asset.fields.registrationDate')"
                                        :rules="requireRules"
                                        :value="fuelConsumption.registrationDate | formatDate('YYYY-MM-DD')"
                                        class="required"
                                        dense outlined placeholder=" "
                                        readonly
                                    />
                                  </template>
                                  <v-date-picker
                                      v-model="fuelConsumption.registrationDate" no-title
                                      @input="menu1 = false"
                                  />
                                </v-menu>
                              </v-col>
                            </v-row>
                          </v-form>
                        </v-card-text>
                        <v-divider/>
                        <v-card-actions class="card-action">
                          <v-spacer/>
                          <v-btn class="mr-2" color="grey" outlined small tile @click="close">
                            {{ $t('asset.dialog.cancel') }}
                          </v-btn>
                          <v-btn :disabled="!valid1" class="px-5"
                                 color="primary" small tile @click="saveItem">
                            {{ $t('asset.dialog.save') }}
                          </v-btn>
                        </v-card-actions>
                      </v-card>
                    </v-dialog>
                  </template>
                </v-data-table>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'asset.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('asset.dialog.save') }}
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
            {{ $t('asset.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('asset.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('asset.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('asset.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog add Address-->
    <address-dialog :add-modal="true"/>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import Address from '@/module/configuration/address/Address';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Asset',
  mixins: [repeatedElement],
  components: {'address-dialog': Address, Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      valid1: false,
      dialog1: false,
      menu1: false,
      menu2: false,
      menu3: false,
      addCriteriaButton: true,
      oldState: {},
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();

    const request = [
      this.fetchListAsset(),
      this.fetchListItems(),
      this.fetchListCountry(),
      this.fetchListAddress(),
      this.fetchListUnits()
    ];
    // todo ver lo del equipent
    if (this.sgpa) {
      request.push(this.fetchAllEquipments());
    } else {
      request.push(this.fetchListEquipmentGroup());
    }

    Promise.all(request).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListUnits: 'units/fetchListUnits',
      fetchListCountry: 'items/fetchListCountry',
      fetchAllEquipments: 'integration/fetchAllEquipments',
      fetchListEquipmentGroup: 'equipment/fetchListEquipmentGroup',
      fetchListAddress: 'address/fetchListAddress',
      fetchListItems: 'items/fetchListItems',
      fetchListAsset: 'asset/fetchListAsset',
      createAsset: 'asset/createAsset',
      editAsset: 'asset/editAsset',
      deleteAsset: 'asset/deleteAsset',
      reset: 'asset/reset',
      addCriteria: 'asset/addCriteria',
      editCriteria: 'asset/editCriteria',
      deleteCriteria: 'asset/deleteCriteria',
      resetCriteria: 'asset/resetCriteria',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEditAddress: 'address/addOrEdit',
      addOrEdit: 'asset/addOrEdit',
      cancel: 'asset/cancel',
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
    },
    deleteItemDialog() {
      this.hideLoading();
      this.deleteAsset(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.assetList, ['name', 'serialNo'], 'asset')) {
        this.hideLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createAsset(this.itemSelected) :
            this.editAsset(this.itemSelected);
      }
    },
    saveItem() {
      if (!this.checkRepeatedDate()) {
        this.dialog1 = false;
        if (this.addCriteriaButton) {
          this.addCriteria();
        }
        this.resetCriteria();
        this.addCriteriaButton = true;
        this.$refs.formModal.reset();
      } else {
        this.showNotify({text: this.$t('asset.notification.dateError'), type: 'error'});
      }
    },
    editItemCriteria(item) {
      if (!this.checkRepeatedDate()) {
        this.dialog1 = true;
        this.addCriteriaButton = false;
        this.oldState = JSON.parse(JSON.stringify(item));
        this.fuelConsumption = item;
      } else {
        this.showNotify({text: this.$t('asset.notification.dateError'), type: 'error'});
      }
    },
    close() {
      if (!this.addCriteriaButton) {
        this.editCriteria(this.oldState);
      }
      this.dialog1 = false;
      this.addCriteriaButton = true;
      this.resetCriteria();
      this.$refs.formModal.reset();
    },
    checkRepeatedDate() {
      let flag = false;
      let fcId;
      const fcd = new Date(this.fuelConsumption.registrationDate).getTime();
      this.fuelConsumption.hasOwnProperty('id') ? fcId = true : fcId = false;
      this.itemSelected.fuelConsumptionList.forEach((i) => {
        const dt = new Date(i.registrationDate).getTime();
        if (fcd === dt) {
          if (fcId) {
            if (this.fuelConsumption.id !== i.id) {
              flag = true;
            }
          } else {
            if (this.fuelConsumption.idT !== i.idT) {
              flag = true;
            }
          }
        }
      });
      return flag;
    }
  },
  computed: {
    ...mapGetters({
      unitsList: 'units/unitsList',
      allEquipments: 'integration/allEquipments',
      itemsList: 'items/itemsList',
      addressList: 'address/addressList',
      assetList: 'asset/assetList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      sgpa: 'general/sgpa',
      headers: 'asset/headers',
      headersFull: 'asset/headersFull',
      assetOwner: 'asset/assetOwner',
      addButton: 'asset/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.asset.editOrAdd,
      itemSelectedState: (state) => state.asset.itemSelected,
      fuelConsumptionState: (state) => state.asset.fuelConsumption
    }),
    itemsListF() {
      return this.itemsList.filter((o) => o.isFixedAsset);
    },
    allEquipmentsF() {
      const equipment = this.itemSelected.item.equipment;
      return this.allEquipments.filter((o) => (o.model === equipment.equipmentModel.name &&
          o.type === equipment.equipmentType.name && o.group === equipment.equipmentGroup.name));
    },
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('asset/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('asset/SET_ITEM_SELECTED', {data});
      }
    },
    fuelConsumption: {
      get() {
        return this.fuelConsumptionState;
      },
      set(data) {
        this.$store.commit('asset/SET_FUEL_SELECTED', {data});
      }
    }
  }
};
</script>
