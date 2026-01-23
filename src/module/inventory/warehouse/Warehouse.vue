<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('warehouse.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('warehouse.table.search')" class="search"
            clearable dense
            full-width prepend-inner-icon="mdi-magnify" rounded single-line solo
        />
      </v-row>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('warehouse.table.list', {title: $t('warehouse.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('warehouse.table.new', {name: $t('warehouse.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="listWarehouse"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.isGroup="{ item }">
          <v-icon v-if="item.isGroup" class="ml-6" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.isGroup" class="ml-6" color="red darken-1">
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
                  {{ $t('warehouse.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('warehouse.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('warehouse.table.delete') }}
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
                addButton ? $t('warehouse.table.new', {name: $t('warehouse.table.title')}) :
                    !view ? $t('warehouse.table.edit', {name: $t('warehouse.table.title')}) :
                        $t('warehouse.table.view', {name: $t('warehouse.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row class="mx-1" justify="start">
                <v-text-field
                    v-model="itemSelected.name" :counter="100"
                    :label="$t('warehouse.fields.name')" :rules="lengthRules(100)"
                    class="required pt-2" dense
                    outlined placeholder=" "
                />
              </v-row>
              <v-row justify="start">
                <v-col class="pb-0 pt-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.phone"
                      :label="$t('warehouse.fields.phone')" dense
                      outlined placeholder=" " type="number"
                  />
                  <v-select
                      v-model="itemSelected.address" :items="addressList"
                      :label="$t('warehouse.fields.address')" :readonly="view"
                      :rules="selectRule" class="required add-buttom" dense
                      append-outer-icon="mdi-plus" @click:append-outer="addOrEditAddress"
                      item-text="name" outlined placeholder=" " return-object
                  />
                </v-col>
                <v-col class="pb-0 pt-0" cols="12" md="6">
                  <v-checkbox
                      v-model="itemSelected.isGroup"
                      :label="$t('warehouse.fields.isGroup')"
                  />
                  <v-autocomplete
                      v-model="itemSelected.parent" :clearable="!view"
                      :items="parentList"
                      :label="$t('warehouse.fields.parent')" dense
                      item-text="name" outlined placeholder=" " return-object
                  />
                </v-col>
              </v-row>
              <v-row justify="start">
                <v-col class="pb-0 pt-0" cols="12">
                  <v-text-field
                      v-model="itemSelected.address.address1"
                      :label="$t('address.fields.address1')"
                      dense outlined placeholder=" " readonly
                  />
                  <v-text-field
                      v-model="itemSelected.address.address2"
                      :label="$t('address.fields.address2')"
                      dense outlined placeholder=" " readonly
                  />
                </v-col>
                <v-row class="mx-1" justify="space-around">
                  <v-col cols="12" md="6">
                    <v-text-field
                        v-model="itemSelected.address.state"
                        :label="$t('address.fields.state')"
                        dense outlined placeholder=" " readonly
                    />
                    <v-text-field
                        v-model="itemSelected.address.city"
                        :label="$t('address.fields.city')"
                        dense outlined placeholder=" " readonly
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                        v-model="itemSelected.address.country"
                        :label="$t('address.fields.country')"
                        dense outlined placeholder=" " readonly
                    />
                    <v-text-field
                        v-model="itemSelected.address.zipCode"
                        :label="$t('address.fields.zipCode')"
                        dense outlined placeholder=" " readonly
                    />
                  </v-col>
                </v-row>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'warehouse.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('warehouse.dialog.save') }}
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
            {{ $t('warehouse.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('warehouse.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('warehouse.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('warehouse.dialog.accept') }}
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
import Address from '@/module/configuration/address/Address.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Warehouse',
  mixins: [repeatedElement],
  components: {'address-dialog': Address, Breadcrumbs},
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
      this.fetchListWarehouse(),
      this.fetchListCountry(),
      this.fetchListAddress()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCountry: 'items/fetchListCountry',
      fetchListWarehouse: 'warehouse/fetchListWarehouse',
      fetchListAddress: 'address/fetchListAddress',
      createWarehouse: 'warehouse/createWarehouse',
      editWarehouse: 'warehouse/editWarehouse',
      deleteWarehouse: 'warehouse/deleteWarehouse',
      reset: 'warehouse/reset',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEditAddress: 'address/addOrEdit',
      addOrEdit: 'warehouse/addOrEdit',
      cancel: 'warehouse/cancel',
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
      this.view = false;
      this.$refs.form.resetValidation();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteWarehouse(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (this.itemSelected.parent) {
        if (this.itemSelected.parent.id === '' || this.itemSelected.parent.id === undefined) {
          this.itemSelected.parent = null;
        } else {
          if (this.find(this.itemSelected, this.itemSelected.parent, false)) {
            this.showNotify({text: this.$i18n.t('warehouse.notification.cycleError'), type: 'error'});
            return;
          }
        }
      }
      if (!this.repeatedElement(this.itemSelected, this.listWarehouse, ['name'], 'warehouse')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createWarehouse(this.itemSelected) :
            this.editWarehouse(this.itemSelected);
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      listWarehouse: 'warehouse/listWarehouse',
      addressList: 'address/addressList',
      lengthRules: 'general/lengthRules',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      headers: 'warehouse/headers',
      addButton: 'warehouse/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.warehouse.editOrAdd,
      itemSelectedState: (state) => state.warehouse.itemSelected
    }),
    parentList() {
      const id = this.itemSelected.id;
      return this.listWarehouse.filter((o) => (o.isGroup && o.id !== id));
    },
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('warehouse/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('warehouse/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
