<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('currency.table.title') }}
      </v-toolbar-title>
      <v-text-field v-model="search" :hide-details="true"
                    :label="$t('currency.table.search')"
                    class="search" clearable
                    prepend-inner-icon="mdi-magnify" single-line solo
      />
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('currency.table.list', {title: $t('currency.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('currency.table.new', {name: $t('currency.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="currencyList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.enabled="{ item }">
          <v-icon v-if="item.enabled" class="ml-6" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.enabled" class="ml-6" color="red darken-1">
            mdi-close-circle
          </v-icon>
        </template>
        <template v-slot:item.action="{ item }">
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="viewItem(item)">
            <v-icon left small>mdi-eye</v-icon>
            {{ $t('currency.table.view', {name: ''}) }}
          </v-btn>
          <v-btn v-if="hasWriter" class="mr-2 text-capitalize" color="grey" outlined small
                 tile @click="editItem(item)">
            <v-icon left small>mdi-pencil</v-icon>
            {{ $t('currency.table.edit', {name: ''}) }}
          </v-btn>
          <v-btn v-if="hasWriter" class="text-capitalize" color="grey" outlined small
                 tile @click="deleteItem(item)">
            <v-icon left small>mdi-delete</v-icon>
            {{ $t('currency.table.delete') }}
          </v-btn>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="600px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('currency.table.new', {name: $t('currency.table.title')}) :
                    !view ? $t('currency.table.edit', {name: $t('currency.table.title')}) :
                        $t('currency.table.view', {name: $t('currency.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('currency.fields.name')" :readonly="view"
                      :rules="lengthRules(80)" class="required"
                      dense outlined
                  />
                  <v-text-field
                      v-model="itemSelected.fractionName" :label="$t('currency.fields.fractionName')"
                      :readonly="view"
                      :rules="requireRules" class="required"
                      dense outlined
                  />
                  <v-text-field
                      v-model="itemSelected.fractionUnits" :label="$t('currency.fields.fractionUnits')"
                      :readonly="view"
                      :rules="requireRules" class="required" dense
                      outlined type="number"
                  />
                  <v-text-field
                      v-model="itemSelected.smallestFractionValue" :label="$t('currency.fields.smallestFractionValue')"
                      :readonly="view"
                      :rules="requireRules" class="required" dense
                      outlined type="number"
                  />
                  <v-checkbox v-model="itemSelected.enabled" :label="$t('currency.fields.enabled')"
                              :readonly="view" class="mx-2"
                  />
<!--                  <span>{{ 20000.90 | currency(optionSelected) }}</span>-->
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.symbol" :label="$t('currency.fields.symbol')"
                      :readonly="view"
                      :rules="requireRules" class="required"
                      dense outlined
                  />
                  <v-select
                      v-model="itemSelected.thousandsSeparator"
                      :items="separator" :label="$t('currency.fields.thousandsSeparator')" :readonly="view"
                      :rules="requireRules" class="required"
                      dense outlined
                  />
                  <v-text-field
                      v-model="itemSelected.fractionCount" :label="$t('currency.fields.fractionCount')"
                      :readonly="view"
                      :rules="requireRules" class="required" dense
                      outlined type="number"
                  >
                  </v-text-field>
                  <v-select
                      v-model="itemSelected.symbolPosition" :items="position"
                      :label="$t('currency.fields.symbolPosition')"
                      :readonly="view"
                      :rules="selectRule" class="required" dense
                      item-text="name"
                      item-value="value" outlined
                  />
                  <v-text-field
                      v-model="itemSelected.description" :counter="200" :label="$t('currency.fields.description')"
                      :readonly="view"
                      :rules="lengthRules(200)" class="required"
                      dense outlined
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'currency.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('currency.dialog.save') }}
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
            {{ $t('currency.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('currency.dialog.message') }}</v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('currency.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('currency.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import i18n from '@/plugins/i18n';
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Currency',
  mixins: [repeatedElement],
  components: {Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      oldStateItem: {},
      separator: ['.', ','],
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListCurrency(this.$toast)
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCurrency: 'currency/fetchListCurrency',
      createCurrency: 'currency/createCurrency',
      editCurrency: 'currency/editCurrency',
      deleteCurrency: 'currency/deleteCurrency',
      reset: 'currency/reset'
    }),
    ...mapMutations({
      addOrEdit: 'currency/addOrEdit',
      cancel: 'currency/cancel',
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
      this.deleteCurrency([this.item.id, this.$toast]);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.itemSelected.fractionSeparator = this.itemSelected.thousandsSeparator === '.' ? ',' : '.';
      if (!this.repeatedElement(this.itemSelected, this.currencyList, ['name'], 'currency')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createCurrency([this.itemSelected, this.$toast]) :
            this.editCurrency([this.itemSelected, this.$toast]);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      currencyList: 'currency/currencyList',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      lengthRules: 'general/lengthRules',
      headers: 'currency/headers',
      addButton: 'currency/addButton'
    }),
    ...mapState({
      editOrAddState: (state) => state.currency.editOrAdd,
      itemSelectedState: (state) => state.currency.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('currency/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('currency/SET_ITEM_SELECTED', {data});
      }
    },
    position() {
      return [{value: 'front', name: i18n.t('currency.position.front')},
        {value: 'end', name: i18n.t('currency.position.end')}];
    },
    optionSelected() {
      return {
        symbol: this.itemSelected.symbol !== '' ?
            this.itemSelected.symbol : '$',
        thousandsSeparator: this.itemSelected.thousandsSeparator,
        fractionCount: this.itemSelected.fractionCount !== '' ?
            this.itemSelected.fractionCount : 2,
        fractionSeparator: this.itemSelected.thousandsSeparator === '.' ?
            ',' : '.',
        symbolPosition: this.itemSelected.symbolPosition,
        symbolSpacing: true
      };
    }
  }
};
</script>
