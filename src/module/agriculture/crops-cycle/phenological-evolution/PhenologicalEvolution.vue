<template>
  <v-container class="pa-0" fluid>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{
            $t('phenologicalEvolution.table.list', {title: $t('phenologicalEvolution.table.title')})
          }}</span>
        <v-btn v-if="hasWriter" :disabled="cycleSelected.project.id === ''" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('phenologicalEvolution.table.new', {name: $t('phenologicalEvolution.table.title')}) }}
        </v-btn>
        <v-spacer/>
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('phenologicalEvolution.table.search')" class="search" clearable
            dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
        />
      </v-card-title>
      <v-divider class="pb-2"/>
      <v-row justify="end" class="d-print-none">
        <v-col cols="5" align="center" class="py-0">
          <v-autocomplete-select-all
              :items="columnsList"
              item-text="text"
              :label="$t('phenologicalEvolution.table.selected')"
              return-object multiple
              v-model="selectedColumn"/>
        </v-col>
      </v-row>
      <v-data-table
          id="evolution"
          :search="search"
          :items="itemsGroup"
          :headers="headersGroup"
          :items-per-page="15"
          :calculate-widths="true"
          class="elevation-1 d-print-table"
      >
        <template v-slot:[`item.${colum.value}`]="{ item,  value }" v-for="(colum, i) in selectedColumn">
          <template v-if="value">
            <v-menu absolute offset-y style="max-width: 600px" :key="i">
              <template v-slot:activator="{ on }">
                <span v-on="on" class="highlights"> {{ value.changeDate | formatDate('DD/MM/YYYY') }}</span>
              </template>
              <v-list dense>
                <v-list-item-group color="primary">
                  <v-list-item v-if="hasWriter" @click="editItem(value)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-pencil</v-icon>
                      {{ $t('phenologicalEvolution.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(value)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('phenologicalEvolution.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-menu>
          </template>
          <template v-else>
            <v-icon class="d-print-none" @click="addOrEdit" :key="i">mdi-plus</v-icon>
          </template>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="800px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('phenologicalEvolution.table.new', {name: $t('phenologicalEvolution.table.title')}) :
                    $t('phenologicalEvolution.table.edit', {name: $t('phenologicalEvolution.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-col class="pb-0" cols="12" md="6">
                  <v-select
                      v-model="itemSelected.cropCycle"
                      :items="cropCycleList" :label="$t('phenologicalEvolution.fields.cropCycle')"
                      class="required" item-text="title" placeholder=" "
                      outlined dense readonly return-object
                  />
                  <v-menu
                      ref="menu1" v-model="menu1"
                      :close-on-content-click="false" max-width="290px" min-width="290px"
                      offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('phenologicalEvolution.fields.changeDate')"
                          :rules="requireRules"
                          :value="itemSelected.changeDate | formatDate('DD/MM/YYYY')" class="required" dense outlined
                          placeholder=" " readonly required
                      />
                    </template>
                    <v-date-picker
                        v-model="itemSelected.changeDate"
                        :max="itemSelected.cropCycle ? itemSelected.cropCycle.endDate: ''"
                        :min="itemSelected.cropCycle ? itemSelected.cropCycle.startDate: ''" no-title
                        @input="menu1 = false"
                    />
                  </v-menu>
                </v-col>
                <v-col class="pb-0" cols="12" md="6">
                  <v-autocomplete
                      v-model="itemSelected.varietyList"
                      :items="cycleSelected.crop ? cycleSelected.crop.varietyList : []"
                      :label="$t('phenologicalEvolution.fields.varietyList')" class="required"
                      item-text="name" return-object item-value="id"
                      dense outlined placeholder=" "
                  />
                  <v-autocomplete
                      v-model="itemSelected.state"
                      :items="itemSelected.varietyList ? itemSelected.varietyList.phenologicalStateList : []"
                      :label="$t('phenologicalEvolution.fields.state')" class="required"
                      item-text="phenologicalState.name" return-object
                      dense outlined placeholder=" "
                  />
                </v-col>
                <v-col cols="12" class="pa-0">
                  <selection-map
                      v-model="itemSelected.location"
                      :items="cycleSelected ? cycleSelected.locationList:[]"
                      item-text="name" item-value="id"
                      multiple :rules="selectRule" :view="viewEdit"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('phenologicalEvolution.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('phenologicalEvolution.dialog.save') }}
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
            {{ $t('phenologicalEvolution.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text class="mt-2 text-subtitle-1">{{ $t('phenologicalEvolution.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('phenologicalEvolution.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('phenologicalEvolution.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import * as _ from 'lodash';
import SelectionMap from '@/components/SelectionMap';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
import VAutocompleteSelectAll from '@/components/AutoCompleteSelectAll';

export default {
  name: 'PhenologicalEvolution',
  components: {VAutocompleteSelectAll, SelectionMap},
  data() {
    return {
      item: '',
      search: '',
      menu1: false,
      valid: false,
      dialog: false,
      viewEdit: false,
      oldStateItem: {},
      selectedColumn: [],
      hasWriter: this.$route.meta.hasWriter,
    };
  },
  created() {
    this.reset();
    this.showLoading();
    Promise.all([
      this.fetchListPhenologicalEvolution()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListPhenologicalEvolution: 'phenologicalEvolution/fetchListPhenologicalEvolution',
      createPhenologicalEvolution: 'phenologicalEvolution/createPhenologicalEvolution',
      editPhenologicalEvolution: 'phenologicalEvolution/editPhenologicalEvolution',
      deletePhenologicalEvolution: 'phenologicalEvolution/deletePhenologicalEvolution',
      reset: 'phenologicalEvolution/reset'
    }),
    ...mapMutations({
      addOrEdit: 'phenologicalEvolution/addOrEdit',
      cancel: 'phenologicalEvolution/cancel',
    }),
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = {...item, location: [item.location]};
      this.viewEdit = true;
      this.itemSelected.varietyList = this.cycleSelected.crop.varietyList.find((f) => f.id === item.state.variety.id);
      this.oldStateItem = Object.assign({}, item);
    },
    closeView() {
      this.viewEdit = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deletePhenologicalEvolution(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.showLoading();
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createPhenologicalEvolution(this.itemSelected) :
          this.editPhenologicalEvolution(this.itemSelected);
      setTimeout(() => this.$refs.form.resetValidation(), 1000);
    }
  },
  watch: {
    columnsList() {
      this.selectedColumn = [...this.columnsList];
    }
  },
  computed: {
    ...mapGetters({
      locationsList: 'locations/locationsList',
      cropCycleList: 'cropCycle/cropCycleList',
      phenologicalEvolutionList: 'phenologicalEvolution/phenologicalEvolutionList',
      headers: 'phenologicalEvolution/headers',
      addButton: 'phenologicalEvolution/addButton',
      cycleSelected: 'projectsTask/cycleSelected',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule'
    }),
    ...mapState({
      editOrAddState: (state) => state.phenologicalEvolution.editOrAdd,
      itemSelectedState: (state) => state.phenologicalEvolution.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('phenologicalEvolution/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('phenologicalEvolution/SET_ITEM_SELECTED', {data});
      }
    },
    columnsList() {
      const states = _.groupBy(
          this.phenologicalEvolutionList.filter((f) => this.cycleSelected.id === f.cropCycle.id),
          'state.phenologicalState.name');
      return _.sortBy(_.map(states, (e, k) => ({
        text: k,
        width: 150,
        align: 'center',
        value: 'e' + e[0].state.phenologicalState.id,
        order: e[0].state.order
      })), 'order');
    },
    headersGroup() {
      return [
        {text: this.$t('locations.table.name'), align: 'left', value: 'locations.name'},
        {text: this.$t('locations.table.zoneCode'), value: 'locations.zoneCode'},
        {text: this.$t('locations.table.fieldCode'), value: 'locations.fieldCode'},
        {text: this.$t('cropCycle.fields.variety'), value: 'variety.variety.name'},
        ..._.sortBy(this.selectedColumn, 'order')
      ];
    },
    itemsGroup() {
      return _.map(_.groupBy(
          this.phenologicalEvolutionList.filter((f) => this.cycleSelected.id === f.cropCycle.id),
          'location.id'), (e, k) => {
        const locationId = parseInt(k);
        const data = this.locationsList.find((f) => f.id === locationId);
        const variety = this.cycleSelected.cropCycleVarietyList.find((v) => v.location === locationId);
        const obj = {locations: data, variety};
        e.forEach((c) => {
          obj['e' + c.state.phenologicalState.id] = c;
        });
        return obj;
      });
    }
  }
};
</script>

<style scoped>
.highlights:hover {
  border: solid 1px black;
  padding: 16px;
}
</style>