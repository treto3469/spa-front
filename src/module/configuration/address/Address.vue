<template>
  <v-container fluid>
    <template v-if="!addModal">
      <v-app-bar flat>
        <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
          {{ $t('address.table.title') }}
        </v-toolbar-title>
        <v-row justify="center">
          <v-text-field
              v-model="search" :hide-details="true"
              :label="$t('address.table.search')" class="search" clearable dense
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
          <span class="mr-10"> {{ $t('address.table.list', {title: $t('address.table.title')}) }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('address.table.new', {name: $t('address.table.title')}) }}
          </v-btn>
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="addressList"
            :items-per-page="15"
            :search="search"
            class="elevation-1"
        >
          <template v-slot:item.modified="{ item }">
            <label> {{ item.modified | formatDate }}</label>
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
                    {{ $t('address.table.view', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="editItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-pencil</v-icon>
                    {{ $t('address.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('address.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-card>
      <!--dialog confirm deleted-->
      <v-row justify="center">
        <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
          <v-card>
            <v-card-title class="text-h5">
              <v-icon class="mr-2" color="error">mdi-alert</v-icon>
              {{ $t('address.dialog.title') }}
            </v-card-title>
            <v-divider/>
            <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('address.dialog.message') }}
            </v-card-text>
            <v-divider/>
            <v-card-actions class="card-action">
              <v-spacer/>
              <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
                {{ $t('address.dialog.cancel') }}
              </v-btn>
              <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
                {{ $t('address.dialog.accept') }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('address.table.new', {name: $t('address.table.title')}) :
                    !view ? $t('address.table.edit', {name: $t('address.table.title')}) :
                        $t('address.table.view', {name: $t('address.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="start">
                <v-col class="pb-0 mb-0" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('address.fields.name')"
                      :rules="lengthRules(80)" class="required"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row justify="start">
                <v-col cols="12">
                  <v-text-field
                      v-model="itemSelected.address1"
                      :label="$t('address.fields.address1')"
                      :rules="requireRules" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.address2" :hide-details="true"
                      :label="$t('address.fields.address2')" dense
                      outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.state" :label="$t('address.fields.state')"
                      :rules="requireRules" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.city" :label="$t('address.fields.city')"
                      :rules="requireRules" class="required"
                      dense outlined placeholder=" "
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-autocomplete
                      v-model="itemSelected.country" :clearable="!view"
                      :items="countryList"
                      :label="$t('address.fields.country')"
                      :rules="requireRules" class="required"
                      dense item-text="name"
                      item-value="name"
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.zipCode"
                      :label="$t('address.fields.zipCode')"
                      :rules="requireRules" class="required"
                      dense
                      outlined placeholder=" "
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'address.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('address.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Address',
  mixins: [repeatedElement],
  components: {Breadcrumbs},
  props: {
    addModal: {
      type: Boolean,
      default: false
    }
  },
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
    if (!this.addModal) {
      this.showLoading();
      this.reset();
      Promise.all([
        this.fetchListCountry(),
        this.fetchListAddress()
      ]).then(() => this.hideLoading());
    }
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCountry: 'items/fetchListCountry',
      fetchListAddress: 'address/fetchListAddress',
      createAddress: 'address/createAddress',
      editAddress: 'address/editAddress',
      deleteAddress: 'address/deleteAddress',
      reset: 'address/reset'
    }),
    ...mapMutations({
      addOrEdit: 'address/addOrEdit',
      cancel: 'address/cancel',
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
      this.$refs.form.reset();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteAddress(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.addressList, ['name'], 'address')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createAddress(this.itemSelected) :
            this.editAddress(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      addressList: 'address/addressList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'address/headers',
      addButton: 'address/addButton',
      countryList: 'items/countryList',
    }),
    ...mapState({
      editOrAddState: (state) => state.address.editOrAdd,
      itemSelectedState: (state) => state.address.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('address/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('address/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
