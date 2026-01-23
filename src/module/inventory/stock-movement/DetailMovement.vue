<template>
  <v-col class="pr-0 pl-0 pb-0" cols="12">
    <v-data-table
        :headers="headersDetails"
        :items="itemSelected.stockMovementDetailList"
    >
      <template v-slot:item.action="{ item }">
        <v-icon v-if="view" class="mr-2" small @click="viewItemCriteria(item)"> mdi-eye</v-icon>
        <v-icon v-if="!view" class="mr-2" small @click="editItemCriteria(item)"> mdi-pencil</v-icon>
        <v-icon v-if="!view" small @click="deleteCriteria(item)">mdi-delete</v-icon>
      </template>
      <template v-slot:top>
        <v-dialog v-model="dialog" max-width="800px" persistent scrollable>
          <template v-slot:activator="{ on }">
            <v-btn v-if="!view" v-on="on" class="ml-2" color="primary" small>
              <v-icon>mdi-plus</v-icon>
              {{ $t('stockMovement.table.new', {name: $t('stockMovement.table.newDetail')}) }}
            </v-btn>
          </template>
          <v-card>
            <v-card-title small>
              <v-icon v-if="addCriteriaButton" class="mr-2">mdi-plus-box</v-icon>
              <v-icon v-if="(!addCriteriaButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
              <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
              <span class="mr-10">{{
                  addCriteriaButton ? $t('stockMovement.table.new', {name: $t('stockMovement.table.newDetail')}) :
                      !view ? $t('stockMovement.table.edit', {name: $t('stockMovement.table.newDetail')}) :
                          $t('stockMovement.table.view', {name: $t('stockMovement.table.newDetail')})
                }}</span>
            </v-card-title>
            <v-divider class="pb-2"/>
            <v-card-text class="pb-0">
              <v-form ref="form" v-model="valid" :readonly="view">
                <v-row>
                  <v-col class="pb-0" cols="12" md="6">
                    <v-text-field
                        v-model="detailMovement.count"
                        :label="$t('stockMovement.fields.count')"
                        :rules="requireRules" class="required" dense
                        outlined placeholder=" " type="number"
                    />
                    <v-autocomplete
                        v-model="detailMovement.item" :items="itemsListS | onlyEnabled"
                        :label="$t('stockMovement.fields.item')"
                        :rules="selectRule" class="required"
                        dense item-text="name" outlined
                        placeholder=" " return-object @change="fillData"
                    />
                    <v-select
                        v-model="detailMovement.selectAction" :items="movement"
                        :label="$t('stockMovement.fields.actionWarehouse')" class="required"
                        dense outlined placeholder=" " @change="clearWarehouse"
                    />
                  </v-col>
                  <v-col class="pb-0" cols="12" md="6">
                    <v-autocomplete
                        v-model="detailMovement.stockMeasurementUnit"
                        :items="unitsList | unitMeasure(['Mass', 'Volume', 'Unit'])"
                        :label="$t('stockMovement.fields.stockMeasurementUnit')" :rules="requireRules"
                        class="required" dense
                        item-text="name"
                        outlined placeholder=" " return-object
                    />
                    <v-currency
                        v-model="detailMovement.valuationRate"
                        :label="$t('stockMovement.fields.valuationRate')"
                    />
                  </v-col>
                </v-row>
                <v-row justify="start">
                  <v-col v-if="(detailMovement.selectAction === 1 || detailMovement.selectAction === 2)"
                         class="pb-0 pt-0" cols="12" md="6">
                    <v-autocomplete
                        v-model="detailMovement.sourceWarehouse"
                        :clearable="!view" :items="listWarehouse"
                        :label="$t('stockMovement.fields.sourceWarehouse')" :rules="selectRule"
                        class="required" dense item-text="name"
                        outlined placeholder=" " return-object
                    />
                  </v-col>
                  <v-col v-if="(detailMovement.selectAction === 0 || detailMovement.selectAction === 2)"
                         class="pb-0 pt-0" cols="12" md="6">
                    <v-autocomplete
                        v-model="detailMovement.targetWarehouse" :clearable="!view"
                        :items="listWarehouse"
                        :label="$t('stockMovement.fields.targetWarehouse')" :rules="selectRule"
                        class="required" dense item-text="name"
                        outlined placeholder=" " return-object
                    />
                  </v-col>
                </v-row>
                <v-row class="full-width-table" justify="start">
                  <v-col class="pt-0 pr-0 pl-0 pb-0" cols="12">
                    <v-data-table
                        :headers="headersSerial"
                        :items="detailMovement.itemSerialList">
                      <template v-slot:item.action="{ item }">
                        <v-icon v-if="!view" class="mr-2" small @click="editDetail(item)">
                          mdi-pencil
                        </v-icon>
                        <v-icon v-if="!view" small @click="deleteDetail(item)">
                          mdi-delete
                        </v-icon>
                      </template>
                      <template v-slot:top>
                        <v-dialog v-model="dialog1" max-width="500px" persistent scrollable>
                          <template v-slot:activator="{ on }">
                            <v-btn v-if="!view" v-on="on" class="ml-3" color="primary" small>
                              <v-icon>mdi-plus</v-icon>
                              {{ $t('stockMovement.table.new', {name: $t('stockMovement.table.newCode')}) }}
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
                                  $t('stockMovement.table.new', {name: $t('stockMovement.table.newCode')})
                                }}</span>
                            </v-card-title>
                            <v-divider class="pb-2"/>
                            <v-card-text class="pb-0">
                              <v-form ref="form1" v-model="valid1">
                                <v-row>
                                  <v-col cols="12">
                                    <v-text-field
                                        v-model="serialItem.serialNo"
                                        :label="$t('stockMovement.fields.serialNo')" :rules="requireRules"
                                        class="required" dense outlined
                                        placeholder=" " type="number"
                                    />
                                    <v-text-field
                                        v-model="serialItem.batch"
                                        :label="$t('stockMovement.fields.batch')" :rules="requireRules"
                                        class="required" dense outlined
                                        placeholder=" " type="number"
                                    />
                                    <v-text-field
                                        v-model="serialItem.barCode"
                                        :label="$t('stockMovement.fields.barCode')"
                                        dense outlined placeholder=" "
                                    />
                                  </v-col>
                                </v-row>
                              </v-form>
                            </v-card-text>
                            <v-divider/>
                            <v-card-actions class="card-action">
                              <v-spacer/>
                              <v-btn class="mr-2" color="grey" outlined
                                     small tile @click="closeDetail">
                                {{ $t('stockMovement.dialog.cancel') }}
                              </v-btn>
                              <v-btn v-if="!view" :disabled="!valid1"
                                     class="px-5" color="primary" small tile @click="saveDetail">
                                {{ $t('stockMovement.dialog.save') }}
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
              <v-btn class="mr-2" color="grey" outlined small tile @click="close">
                {{ $t(view ? 'general.dialog.close' : 'stockMovement.dialog.cancel') }}
              </v-btn>
              <v-btn v-if="!view" :disabled="disableSave" class="px-5" color="primary" small tile
                     @click="saveItem">
                {{ $t('stockMovement.dialog.save') }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </template>
    </v-data-table>
  </v-col>
</template>

<script>
import moment from 'moment';
import i18n from '@/plugins/i18n';
import VCurrency from '@/components/VCurrency';
import {mapActions, mapGetters, mapState} from 'vuex';

export default {
  name: 'DetailMovement',
  components: {VCurrency},
  props: ['view'],
  data() {
    return {
      itemSerial: '',
      valid: false,
      dialog: false,
      valid1: false,
      dialog1: false,
      addCriteriaButton: true,
      addDetailButton: true,
      oldState: {},
      oldDetailState: {},
      serialItem: {id: '', batch: '', barCode: '', serialNo: ''}
    };
  },
  methods: {
    ...mapActions({
      addCriteria: 'stockMovement/addCriteria',
      editCriteria: 'stockMovement/editCriteria',
      deleteCriteria: 'stockMovement/deleteCriteria',
      resetCriteria: 'stockMovement/resetCriteria',
      showNotify: 'general/showNotify'
    }),
    saveItem() {
      this.dialog = false;
      if (this.addCriteriaButton) {
        this.addCriteria();
      }
      this.resetCriteria();
      this.addCriteriaButton = true;
      this.$refs.form.reset();
    },
    editItemCriteria(item) {
      this.dialog = true;
      this.addCriteriaButton = false;
      this.oldState = JSON.parse(JSON.stringify(item));
      this.detailMovement = item;
    },
    viewItemCriteria(item) {
      this.dialog = true;
      this.addCriteriaButton = false;
      this.oldState = JSON.parse(JSON.stringify(item));
      this.detailMovement = item;
      if (item.sourceWarehouse === null) {
        this.detailMovement.selectAction = 0;
      } else if (item.targetWarehouse === null) {
        this.detailMovement.selectAction = 1;
      } else {
        this.detailMovement.selectAction = 2;
      }
    },
    close() {
      if (!this.addCriteriaButton) {
        this.editCriteria(this.oldState);
      }
      this.dialog = false;
      this.addCriteriaButton = true;
      this.resetCriteria();
    },
    saveDetail() {
      if (this.checkRepeat()) {
        this.showNotify({text: i18n.t('stockMovement.notification.errorErrorRepeat'), type: 'error'});
      } else {
        this.dialog1 = false;
        if (this.addDetailButton) {
          delete this.serialItem.id;
          this.serialItem.idT = Math.random();
          this.detailMovement.itemSerialList.push(this.serialItem);
        }
        this.resetDetail();
        this.addDetailButton = true;
        this.$refs.form1.reset();
      }
    },
    editDetail(item) {
      this.dialog1 = true;
      this.addDetailButton = false;
      this.oldDetailState = JSON.parse(JSON.stringify(item));
      this.serialItem = item;
    },
    deleteDetail(item) {
      this.detailMovement.itemSerialList = item.id ?
          this.detailMovement.itemSerialList.filter((o) => o.id !== item.id) :
          this.detailMovement.itemSerialList.filter((o) => o.idT !== item.idT);
    },
    closeDetail() {
      if (!this.addDetailButton) {
        const itemIndex = this.detailMovement.itemSerialList
            .findIndex((o) => o.id === this.oldDetailState.id);
        const editedItem = {...this.detailMovement.itemSerialList[itemIndex], ...this.oldDetailState};
        this.detailMovement.itemSerialList.splice(itemIndex, 1, editedItem);
      }
      this.dialog1 = false;
      this.addDetailButton = true;
      this.resetDetail();
    },
    resetDetail() {
      this.serialItem = {id: '', batch: '', barCode: '', serialNo: ''};
    },
    clearWarehouse() {
      this.detailMovement.targetWarehouse = null;
      this.detailMovement.sourceWarehouse = null;
    },
    checkRepeat() {
      return this.detailMovement.itemSerialList
          .filter((f) =>
              (f.serialNo === this.serialItem.serialNo && f.batch === this.serialItem.batch)).length !== 0;
    },
    fillData() {
      this.detailMovement.stockMeasurementUnit = this.detailMovement.item.stockMeasurementUnit;

      if (this.detailMovement.item.itemPriceList.length === 1) {
        this.detailMovement.valuationRate = this.detailMovement.item.itemPriceList[0].rate;
      } else if (this.detailMovement.item.itemPriceList.length > 1) {
        const dateSelect = this.itemSelected.postingDate;
        if (dateSelect) {
          const result = this.detailMovement.item.itemPriceList
              .find((d) => moment(dateSelect).isBetween(d.validFrom, d.validUpto));
          this.detailMovement.valuationRate = result ? result.rate :
              this.detailMovement.item.itemPriceList[0].rate;
        } else {
          this.detailMovement.valuationRate =
              this.detailMovement.item.itemPriceList[0].rate;
        }
      } else {
        this.detailMovement.valuationRate = 0;
      }
    }
  },
  computed: {
    ...mapGetters({
      selectRule: 'general/selectRule',
      requireRules: 'general/requireRules',
      headersDetails: 'stockMovement/headersDetails',
      headersSerial: 'stockMovement/headersSerial',
      movement: 'stockMovement/movement',
      itemsList: 'items/itemsList',
      unitsList: 'units/unitsList',
      listWarehouse: 'warehouse/listWarehouse',
    }),
    ...mapState({
      itemSelectedState: (state) => state.stockMovement.itemSelected,
      detailMovementState: (state) => state.stockMovement.detailMovement
    }),
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('stockMovement/SET_ITEM_SELECTED', {data});
      }
    },
    detailMovement: {
      get() {
        return this.detailMovementState;
      },
      set(data) {
        this.$store.commit('stockMovement/SET_DETAILITEM_SELECTED', {data});
      }
    },
    disableSave() {
      if (!this.valid) {
        return true;
      } else {
        return Number(this.detailMovement.count) !== this.detailMovement.itemSerialList.length;
      }
    },
    itemsListS() {
      return this.itemsList.filter((f) => f.isStockItem);
    },
  }
};
</script>
