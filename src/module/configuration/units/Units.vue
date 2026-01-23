<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('units.table.title') }}
      </v-toolbar-title>
      <v-text-field v-model="search" :hide-details="true"
                    :label="$t('units.table.search')"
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
        <span class="mr-10"> {{ $t('units.table.list', {title: $t('units.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('units.table.new', {name: $t('units.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="unitsList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.isInteger="{ item }">
          <v-icon v-if="item.isInteger" class="ml-6" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.isInteger" class="ml-6" color="red darken-1"/>
        </template>
        <template v-slot:item.action="{ item }">
          <v-menu bottom left offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn v-bind="attrs" v-on="on" dark icon>
                <v-icon color="grey">mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list dense min-width="150px">
              <v-list-item v-if="hasWriter" :disabled="item.baseMeasurementUnit === null" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('units.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" :disabled="item.baseMeasurementUnit === null" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('units.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="550px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('units.table.new', {name: $t('units.table.title')}) :
                    $t('units.table.edit', {name: $t('units.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="center">
                <v-row justify="space-between">
                  <v-col cols="12" md="6">
                    <v-text-field
                        v-model="itemSelected.name" :counter="80"
                        :label="$t('units.fields.name')"
                        :rules="lengthRules(80)" class="required"
                        dense
                        outlined placeholder=" "
                    />
                    <v-select
                        v-model="itemSelected.measurementUnitGroup" :clearable="true"
                        :hide-selected="true" :items="allGroupUnits"
                        :label="$t('units.fields.measurementUnitGroup')" :rules="selectRules"
                        class="required" dense
                        item-text="name"
                        outlined placeholder=" " return-object
                    >
                    </v-select>
                    <v-text-field
                        v-model="itemSelected.factor"
                        :label="$t('units.fields.factor')"
                        :rules="dynamicRules(['require', 'thanZero',itemSelected.isInteger ? 'integer' : 'fraction'])"
                        class="required"
                        dense outlined
                        placeholder=" " type="number"
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                        v-model="itemSelected.code" :label="$t('units.fields.code')"
                        :rules="requireRules" class="required"
                        dense
                        outlined placeholder=" "
                    />
                    <v-select
                        v-model="itemSelected.baseMeasurementUnit" :clearable="true" :disabled="isEmpty"
                        :hide-selected="true"
                        :items="unitMeasureSelected"
                        :label="$t('units.fields.baseMeasurementUnit')" :rules="selectRules"
                        class="required" dense
                        item-text="name"
                        outlined placeholder=" " return-object
                    >
                    </v-select>
                    <v-checkbox
                        v-model="itemSelected.isInteger"
                        :label="$t('units.fields.isInteger')"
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
              {{ $t('units.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('units.dialog.save') }}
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
            {{ $t('units.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('units.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('units.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('units.dialog.accept') }}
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
  name: 'Units',
  mixins: [repeatedElement],
  components: {Breadcrumbs},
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
    Promise.all([
      this.fetchListUnits(),
      this.fetchAllGroupUnits()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListUnits: 'units/fetchListUnits',
      fetchAllGroupUnits: 'groupunits/fetchAllGroupUnits',
      createUnits: 'units/createUnits',
      editUnits: 'units/editUnits',
      deleteUnits: 'units/deleteUnits',
      reset: 'units/reset'
    }),
    ...mapMutations({
      addOrEdit: 'units/addOrEdit',
      cancel: 'units/cancel',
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
      this.deleteUnits(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.unitsList, ['name', 'code'], 'units')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createUnits(this.itemSelected) :
            this.editUnits(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      unitsList: 'units/unitsList',
      basicUnits: 'units/basicUnits',
      allGroupUnits: 'groupunits/allGroupUnits',
      headers: 'units/headers',
      addButton: 'units/addButton',
      dynamicRules: 'general/dynamicRules',
      requireRules: 'general/requireRules',
      integerRule: 'general/integerRule',
      factionRule: 'general/factionRule',
      lengthRules: 'general/lengthRules',
      selectRules: 'general/selectRule'
    }),
    ...mapState({
      editOrAddState: (state) => state.units.editOrAdd,
      itemSelectedState: (state) => state.units.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('units/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('units/SET_ITEM_SELECTED', {data});
      }
    },
    unitMeasureSelected() {
      return (this.itemSelected.measurementUnitGroup !== null &&
          this.itemSelected.measurementUnitGroup !== undefined) ?
          this.basicUnits
              .filter((f) => (f.measurementUnitGroup.code === this.itemSelected.measurementUnitGroup.code))
          : this.basicUnits;
    },
    isEmpty() {
      return _.isEmpty(this.itemSelected.measurementUnitGroup);
    }
  },
};
</script>
