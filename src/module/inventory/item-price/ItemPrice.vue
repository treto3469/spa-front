<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('itemPrice.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('itemPrice.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('itemPrice.table.list', {title: $t('itemPrice.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('itemPrice.table.new', {name: $t('itemPrice.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="itemPriceList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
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
                  {{ $t('itemPrice.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('itemPrice.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('itemPrice.table.delete') }}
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
            <span class="mr-10"> {{
                addButton ? $t('itemPrice.table.new', {name: $t('itemPrice.table.title')}) :
                    !view ? $t('itemPrice.table.edit', {name: $t('itemPrice.table.title')}) :
                        $t('itemPrice.table.view', {name: $t('itemPrice.table.title')})
              }} </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <!--<v-autocomplete
                          :items="currencyList | onlyEnabled"
                          :label="$t('itemPrice.fields.currency')"
                          :rules="requireRules" class="required"
                          item-text="name" required return-object
                          v-model="itemSelected.currency"
                  />-->
                  <v-autocomplete
                      v-model="itemSelected.item"
                      :items="itemsList | onlyEnabled" :label="$t('itemPrice.fields.item')"
                      :rules="requireRules" class="required" dense
                      item-text="name" outlined
                      placeholder=" " return-object @change="checkRangeDay"
                  />
                  <!--<v-text-field
                          :label="$t('itemPrice.fields.minimumQty')" :readonly="view"
                          :rules="[].concat(requireRules,intThanZeroRule)" class="required"
                          type="number" v-model="itemSelected.minimumQty"
                          outlined dense
                  />-->
                  <v-currency
                      v-model="itemSelected.rate"
                      :label="$t('itemPrice.fields.rate')"
                      :rules="requireRules" class="required"

                  />
                  <v-text-field
                      v-if="view" :label="$t('itemPrice.fields.validFrom')"
                      :rules="requireRules" placeholder=" "
                      :value="itemSelected.validFrom | formatDate('YYYY-MM-DD')"
                      class="required" dense outlined
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu1" :close-on-content-click="true"
                      max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on" :label="$t('itemPrice.fields.validFrom')"
                          :rules="requireRules"
                          :value="itemSelected.validFrom | formatDate('YYYY-MM-DD')" class="required"
                          dense outlined placeholder=" " readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.validFrom" :max="maxDays"
                                   no-title @change="checkRangeDay"
                                   @input="menu1 = false"
                    />
                  </v-menu>
                  <v-text-field
                      v-if="view"
                      :label="$t('itemPrice.fields.validUpto')"
                      :value="itemSelected.validUpto | formatDate('YYYY-MM-DD')"
                      dense outlined placeholder=" "
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu2" :close-on-content-click="true"
                      max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('itemPrice.fields.validUpto')"
                          :value="itemSelected.validUpto | formatDate('YYYY-MM-DD')" dense outlined placeholder=" "
                          readonly
                      />
                    </template>
                    <v-date-picker
                        v-model="itemSelected.validUpto" :min="minDays"
                        no-title
                        @change="checkRangeDay"
                        @input="menu2 = false"
                    />
                  </v-menu>
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.priceType" :items="selected"
                      :label="$t('itemPrice.fields.priceType')"
                      :rules="requireRules" class="required"
                      dense item-text="name"
                      item-value="value"
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.notes" :counter="100"
                      :label="$t('itemPrice.fields.notes')" dense
                      outlined placeholder=" "
                  />
                  <v-currency
                      v-model="itemSelected.reference"
                      :label="$t('itemPrice.fields.reference')"
                  />
                  <v-text-field
                      v-model="itemSelected.comments"
                      :hint="$t('itemPrice.fields.hint')"
                      :label="$t('itemPrice.fields.comments')"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'itemPrice.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('itemPrice.dialog.save') }}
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
            {{ $t('itemPrice.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('itemPrice.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('itemPrice.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('itemPrice.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import moment from 'moment';
import i18n from '@/plugins/i18n';
import VCurrency from '@/components/VCurrency';
import Breadcrumbs from '@/components/Breadcrumbs';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'ItemPrice',
  components: {VCurrency, Breadcrumbs},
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
      this.fetchListItemPrice(),
      this.fetchListCurrency(),
      this.fetchListItems()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListItemPrice: 'itemPrice/fetchListItemPrice',
      fetchListCurrency: 'currency/fetchListCurrency',
      fetchListItems: 'items/fetchListItems',
      createItemPrice: 'itemPrice/createItemPrice',
      editItemPrice: 'itemPrice/editItemPrice',
      deleteItemPrice: 'itemPrice/deleteItemPrice',
      reset: 'itemPrice/reset',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'itemPrice/addOrEdit',
      cancel: 'itemPrice/cancel',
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
      this.deleteItemPrice(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.showLoading();
      this.itemSelected.currency = this.defaultCurrency;
      this.itemSelected.minimumQty = 1;
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createItemPrice(this.itemSelected) :
          this.editItemPrice(this.itemSelected);
      setTimeout(() => this.$refs.form.reset(), 1000);
    },
    checkRangeDay() {
      if (this.itemSelected.item.hasOwnProperty('itemPriceList')) {
        if (this.itemSelected.validFrom) {
          const result = this.itemSelected.item.itemPriceList
              .find((d) => moment(this.itemSelected.validFrom).isBetween(d.validFrom, d.validUpto));
          if (result) {
            this.showNotify({text: i18n.t('itemPrice.notification.validFromError'), type: 'error'});
          }
        }
        if (this.itemSelected.validUpto) {
          const result = this.itemSelected.item.itemPriceList
              .find((d) => moment(this.itemSelected.validUpto).isBetween(d.validFrom, d.validUpto));
          if (result) {
            this.showNotify({text: i18n.t('itemPrice.notification.validUptoError'), type: 'error'});
          }
        }
      }
    }
  },
  computed: {
    ...mapGetters({
      defaultCurrency: 'general/defaultCurrency',
      money: 'general/money',
      itemPriceList: 'itemPrice/itemPriceList',
      currencyList: 'currency/currencyList',
      itemsList: 'items/itemsList',
      requireRules: 'general/requireRules',
      intThanZeroRule: 'general/intThanZeroRule',
      headers: 'itemPrice/headers',
      selected: 'itemPrice/selected',
      addButton: 'itemPrice/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.itemPrice.editOrAdd,
      itemSelectedState: (state) => state.itemPrice.itemSelected
    }),
    parentList() {
      const id = this.itemSelected.id;
      return this.itemPriceList.filter((o) => (o.isPrice && o.id !== id));
    },
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('itemPrice/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('itemPrice/SET_ITEM_SELECTED', {data});
      }
    },
    minDays() {
      if (this.itemSelected.validFrom) {
        return new Date(new Date(this.itemSelected.validFrom).getTime() + (1000 * 60 * 60 * 24)).toISOString();
      } else {
        return '';
      }
    },
    maxDays() {
      if (this.itemSelected.validUpto) {
        return new Date(new Date(this.itemSelected.validUpto).getTime() - (1000 * 60 * 60 * 24)).toISOString();
      } else {
        return '';
      }
    }
  }
};
</script>
