<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('cropCycle.table.title') }}
      </v-toolbar-title>
      <v-spacer/>
      <v-select
          v-model="cycleSelected" :hide-details="true"
          :items="cropCycleList" :persistent-hint="false"
          class="select-cycle" item-text="title" return-object
      />
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--tabContent-->
    <v-tabs
        background-color="#f3f3f3"
        class="elevation-3" color="primary"
        next-icon="mdi-arrow-right-bold-box-outline"
        prev-icon="mdi-arrow-left-bold-box-outline"
        show-arrows left
    >
      <v-tab>
        <v-icon class="mr-2">mdi-chart-timeline</v-icon>
        roadmap
      </v-tab>
      <v-tab>
        <v-icon class="mr-2">mdi-sprout</v-icon>
        {{ $t('phenologicalEvolution.table.title') }}
      </v-tab>
      <v-tab>
        <v-icon class="mr-2">mdi-format-list-checks</v-icon>
        {{ $t('projectsTask.table.title') }}
      </v-tab>
      <v-tab>
        <v-icon class="mr-2">mdi-shape-circle-plus</v-icon>
        {{ $t('cropCycle.table.title') }}
      </v-tab>
      <v-tab-item>
        <!--helper diagram-->
        <road-map-gantts/>
      </v-tab-item>
      <v-tab-item>
        <!--phenological evolution -->
        <phenological-evolution/>
      </v-tab-item>
      <v-tab-item>
        <!--task-->
        <project-tasks/>
      </v-tab-item>
      <v-tab-item>
        <!--table crop cycle-->
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10"> {{ $t('cropCycle.table.list', {title: $t('cropCycle.table.title')}) }}</span>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('cropCycle.table.new', {name: $t('cropCycle.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true"
                :label="$t('cropCycle.table.search')" class="search elevation-0"
                clearable dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <v-data-table
              :headers="headers"
              :items="cropCycleList"
              :items-per-page="10"
              :search="search"
              class="elevation-1"
          >
            <template v-slot:item.startDate="{ item }">
              <span>{{ item.startDate | formatDate }}</span>
            </template>
            <template v-slot:item.cycleType="{ item }">
              <span>{{ $t('cropCycle.select.' + item.cycleType) }}</span>
            </template>
            <template v-slot:item.endDate="{ item }">
              <span>{{ item.endDate | formatDate }}</span>
            </template>
            <template v-slot:item.projectStatus="{ item }">
              <span>{{ $t('cropCycle.select.' + item.project.projectStatus) }}</span>
            </template>
            <template v-slot:item.isInteger="{ item }">
              <v-icon v-if="item.isInteger" class="ml-6" color="green darken-1">
                mdi-checkbox-marked-circle
              </v-icon>
              <v-icon v-else class="ml-6" color="red darken-1"/>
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
                      {{ $t('cropCycle.table.view', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="editItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-pencil</v-icon>
                      {{ $t('cropCycle.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('cropCycle.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-divider/>
                  <v-list-item @click="syncDataOpen(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-format-rotate-90</v-icon>
                      {{ $t('cropCycle.table.syncData') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
        </v-card>
      </v-tab-item>
    </v-tabs>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="1100px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('cropCycle.table.new', {name: $t('cropCycle.table.title')}) :
                    !view ? $t('cropCycle.table.edit', {name: $t('cropCycle.table.title')}) :
                        $t('cropCycle.table.view', {name: $t('cropCycle.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-tabs v-model="tab" background-color="transparent"
                      class="pb-3" color="primary" grow>
                <v-tab> {{ $t('cropCycle.table.base') }}</v-tab>
                <v-tab> {{ $t('cropCycle.table.advance') }}</v-tab>
              </v-tabs>
              <v-tabs-items v-model="tab">
                <v-tab-item>
                  <v-row justify="space-between">
                    <v-col class="pb-0" cols="12" md="6">
                      <v-text-field
                          v-model="itemSelected.title" :counter="80"
                          :label="$t('cropCycle.fields.title')"
                          :rules="lengthRules(80)" class="required"
                          dense outlined placeholder=" "
                      />
                      <v-select
                          v-model="itemSelected.cycleType" :clearable="!view"
                          :hide-selected="true" :items="cycleTypes"
                          :label="$t('cropCycle.fields.cycleType')"
                          :rules="selectRule" class="required" dense
                          item-text="text"
                          item-value="value" outlined placeholder=" "
                      />
                      <v-select
                          v-model="itemSelected.crop" :clearable="!view"
                          :hide-selected="true" :items="cropsList"
                          :label="$t('cropCycle.fields.cropName')" :rules="selectRule"
                          class="required" dense
                          item-text="cropName"
                          outlined placeholder=" " return-object
                      />
                    </v-col>
                    <v-col class="pb-0" cols="12" md="6">
                      <v-text-field
                          v-if="view"
                          :label="$t('cropCycle.fields.startDate')"
                          :value="itemSelected.startDate | formatDate('DD/MM/YYYY')" class="required" dense outlined
                          placeholder=" " readonly required
                      />
                      <v-menu
                          v-if="!view" ref="menu1"
                          v-model="menu1" :close-on-content-click="false" max-width="290px"
                          min-width="290px" offset-y transition="scale-transition">
                        <template v-slot:activator="{ on }">
                          <v-text-field
                              v-on="on"
                              :label="$t('cropCycle.fields.startDate')"
                              :rules="requireRules"
                              :value="itemSelected.startDate | formatDate('DD/MM/YYYY')" class="required"
                              dense outlined placeholder=" " readonly required
                          />
                        </template>
                        <v-date-picker
                            v-model="itemSelected.startDate" :max="itemSelected.endDate"
                            no-title @input="menu1 = false"
                        />
                      </v-menu>
                      <v-text-field
                          v-if="view" :label="$t('cropCycle.fields.endDate')"
                          :rules="requireRules"
                          :value="itemSelected.endDate | formatDate('DD/MM/YYYY')" class="required" dense
                          outlined placeholder=" " readonly
                      />
                      <v-menu
                          v-if="!view"
                          ref="menu1" v-model="menu2" :close-on-content-click="false"
                          max-width="290px" min-width="290px" offset-y
                          transition="scale-transition">
                        <template v-slot:activator="{ on }">
                          <v-text-field
                              v-on="on"
                              :label="$t('cropCycle.fields.endDate')"
                              :rules="requireRules"
                              :value="itemSelected.endDate | formatDate('DD/MM/YYYY')" class="required" dense
                              outlined placeholder=" " readonly
                          />
                        </template>
                        <v-date-picker v-model="itemSelected.endDate" :min="cycleMin" no-title @input="menu2 = false"/>
                      </v-menu>
                      <v-select
                          v-model="itemSelected.project.projectStatus"
                          :hide-selected="true" :items="projectStatus"
                          :label="$t('cropCycle.fields.projectStatus')"
                          class="required" placeholder=" "
                          outlined dense item-value="value"
                      />
                    </v-col>
                    <v-col class="pt-0" cols="12">
                      <selection-map
                          v-model="itemSelected.locationList"
                          :items="locationsList" :view="view"
                          item-text="name" item-value="id"
                          multiple
                      />
                    </v-col>
                  </v-row>
                  <v-row justify="start">
                    <v-col class="pt-0" cols="12">
                      <v-textarea
                          v-model="itemSelected.project.notes" :auto-grow="false"
                          :hint="$t('cropCycle.fields.hint')"
                          :no-resize="true"
                          :placeholder="$t('cropCycle.fields.notes')" :readonly="view"
                          :rows="2"
                          dense outlined
                      />
                    </v-col>
                  </v-row>
                </v-tab-item>
                <v-tab-item class="red">
                  <locations-variety :viewCycle="view"/>
                </v-tab-item>
              </v-tabs-items>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'cropCycle.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('cropCycle.dialog.save') }}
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
            {{ $t('cropCycle.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('cropCycle.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('cropCycle.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('cropCycle.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog update data from SGPA-->
    <v-row justify="center">
      <v-dialog v-model="dialogData" max-width="400px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">
            <v-icon class="mr-2" color="error">mdi-format-rotate-90</v-icon>
            {{ $t('cropCycle.table.syncData') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center">
            <v-row>
              <v-col cols="12" class="px-0">
                <v-date-picker
                    v-model="dates"
                    :min="oldStateItem.startDate"
                    :max="maxSyncData"
                    range full-width/>
              </v-col>
            </v-row>
            <v-row>
              <v-col class="pa-0">
                <v-text-field
                    :value="dates | formatDate('DD/MM/YYYY')" placeholder=" "
                    :label="$t('cropCycle.fields.dateRange')" prepend-icon="mdi-calendar"
                    readonly outlined dense
                />
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="syncDataCancel">
              {{ $t('cropCycle.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="syncDataSave" :disabled="dates.length !== 2">
              {{ $t('cropCycle.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import LocationsVariety from './LocationsVariety';
import Breadcrumbs from '@/components/Breadcrumbs';
import SelectionMap from '@/components/SelectionMap';
import repeatedElement from '@/mixins/repeatedElement';
import ProjectTasks from '../project-task/ProjectTasks.vue';
import RoadMapGantts from '../project-task/RoadMapGantts.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
import PhenologicalEvolution from '../phenological-evolution/PhenologicalEvolution';

export default {
  name: 'CropCycle',
  mixins: [repeatedElement],
  components: {
    Breadcrumbs,
    ProjectTasks,
    SelectionMap,
    RoadMapGantts,
    LocationsVariety,
    PhenologicalEvolution
  },
  data() {
    return {
      tab: 0,
      item: '',
      search: '',
      dates: [],
      view: false,
      valid: false,
      dialog: false,
      menu1: false,
      menu2: false,
      dialogData: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();

    const request = [
      this.fetchListLocations(),
      this.fetchListAsset(),
      this.fetchListUnits(),
      this.fetchListCrops(),
      this.fetchListFieldTask(),
      this.fetchListCropCycle(),
      this.fetchListItems(),
      this.fetchListProjectTasks()
    ];

    if (this.sgpa) {
      request.push(this.fetchAllOperations());
    }

    Promise.all(request).then(() => {
      if (this.cropCycleList.length !== 0) {
        this.changeCropCycle(this.cropCycleList[0]);
      }
      setTimeout(() => this.hideLoading(), 200);
    });
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchAllOperations: 'integration/fetchAllOperations',
      fetchListUnits: 'units/fetchListUnits',
      fetchListFieldTask: 'fieldTask/fetchListFieldTask',
      fetchListProjectTasks: 'projectsTask/fetchListProjectTasks',
      changeCropCycle: 'projectsTask/changeCropCycle',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListLocations: 'locations/fetchListLocations',
      fetchListCropCycle: 'cropCycle/fetchListCropCycle',
      createCropCycle: 'cropCycle/createCropCycle',
      editCropCycle: 'cropCycle/editCropCycle',
      deleteCropCycle: 'cropCycle/deleteCropCycle',
      updateRealData: 'cropCycle/updateRealData',
      fetchListItems: 'items/fetchListItems',
      fetchListAsset: 'asset/fetchListAsset',
      reset: 'cropCycle/reset',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'cropCycle/addOrEdit',
      cancel: 'cropCycle/cancel',
    }),
    editItem(item) {
      this.tab = 0;
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = JSON.parse(JSON.stringify(item));
    },
    viewItem(item) {
      this.tab = 0;
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = JSON.parse(JSON.stringify(item));
      this.view = true;
    },
    closeView() {
      this.tab = 0;
      this.view = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteCropCycle(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.itemSelected.project.name = this.itemSelected.title;
      this.itemSelected.project.startDate = this.itemSelected.startDate;
      this.itemSelected.project.endDate = this.itemSelected.endDate;
      if (this.itemSelected.locationList.length !== 0) {
        if (!this.repeatedElement(this.itemSelected, this.cropCycleList, ['title'], 'cropCycle')) {
          this.showLoading();
          this.itemSelected.id === '' || this.itemSelected.id === undefined ?
              this.createCropCycle(this.itemSelected) :
              this.editCropCycle(this.itemSelected);
          setTimeout(() => this.$refs.form.resetValidation(), 1000);
        }
      } else {
        this.showNotify({text: this.$t('cropCycle.notification.cycleLocationsError'), type: 'error'});
      }
    },
    syncDataOpen(item) {
      this.oldStateItem = JSON.parse(JSON.stringify(item));
      this.dialogData = true;
    },
    syncDataSave() {
      this.showLoading();
      this.updateRealData({
        id: this.oldStateItem.id,
        initDate: this.dates[0],
        endDate: this.dates[1],
      });
      this.syncDataCancel();
    },
    syncDataCancel() {
      this.dialogData = false;
      this.oldStateItem = {};
      this.dates = [];
    }
  },
  computed: {
    ...mapGetters({
      unitsList: 'units/unitsList',
      cropsList: 'crops/cropsList',
      locationsList: 'locations/locationsList',
      cropCycleList: 'cropCycle/cropCycleList',
      projectStatus: 'cropCycle/projectStatus',
      headers: 'cropCycle/headers',
      cycleTypes: 'cropCycle/cycleTypes',
      dynamicRules: 'general/dynamicRules',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      selectRule: 'general/selectRule',
      sgpa: 'general/sgpa',
      factionRule: 'general/factionRule',
      addButton: 'cropCycle/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.cropCycle.editOrAdd,
      itemSelectedState: (state) => state.cropCycle.itemSelected,
      cycleSelectedState: (state) => state.projectsTask.cycleSelected,
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('cropCycle/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('cropCycle/SET_ITEM_SELECTED', {data});
      }
    },
    cycleSelected: {
      get() {
        return this.cycleSelectedState;
      },
      set(data) {
        this.$store.commit('projectsTask/CHANGE_CROP_CYCLE', data);
      }
    },
    maxSyncData() {
      return new Date().toISOString();
    },
    cycleMin() {
      if (this.itemSelected.startDate) {
        if (this.itemSelected.cycleType === 'Yearly') {
          const min = new Date(new Date(this.itemSelected.startDate)
              .getTime() + (1000 * 60 * 60 * 24 * 365)).toISOString();
          if (this.itemSelected.endDate === '') {
            // eslint-disable-next-line vue/no-side-effects-in-computed-properties
            this.itemSelected.endDate = min;
          } else {
            const end = new Date(this.itemSelected.endDate);
            if (end < min) {
              // eslint-disable-next-line vue/no-side-effects-in-computed-properties
              this.itemSelected.endDate = min;
            }
          }
          return min;
        } else {
          return new Date(new Date(this.itemSelected.startDate)
              .getTime() + (1000 * 60 * 60 * 24)).toISOString();
        }
      } else {
        return '';
      }
    }
  }
};
</script>

<style scoped>
.v-tab--active {
  background-color: white;
}
</style>
