<template>
  <v-container class="pa-0" fluid>
    <!--table-->
    <v-row justify="center">
      <v-dialog v-model="appointmentListDialog" max-width="1200px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('appointment.table.list', {title: $t('appointment.table.title')}) }}:
              <span style="color: blue;">"{{ title }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-toolbar class="elevation-0">
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('appointment.table.new', {name: $t('appointment.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true"
                :label="$t('projectsTask.table.search')" class="search" clearable
                dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-toolbar>
          <v-divider/>
          <v-data-table
              :headers="headers"
              :items="appointmentList"
              :items-per-page="15"
              :search="search"
              class="elevation-0"
          >
            <template v-slot:item.startDate="{ item }">
              <span>{{ item.startDate | formatDate }}</span>
            </template>
            <template v-slot:item.endDate="{ item }">
              <span>{{ item.endDate | formatDate }}</span>
            </template>
            <template v-slot:item.workerCost="{ item }">
              <currency-input class="currency-disabled" :value="item.workerCost"/>
            </template>
            <template v-slot:item.action="{ item }">
              <v-menu bottom left offset-y>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn v-bind="attrs" v-on="on" dark icon>
                    <v-icon color="grey">mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list dense min-width="150px">
                  <!--<v-list-item @click="viewItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-eye</v-icon>
                      {{ $t('cropCycle.table.view', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>-->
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
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeAppointment">
              {{ $t('general.dialog.close') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="900px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('appointment.table.new', {name: $t('appointment.table.title')}) :
                    $t('appointment.table.edit', {name: $t('appointment.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-between">
                <v-col cols="12" md="6" class="pb-0">
                  <v-text-field
                      v-model="itemSelected.area"
                      :label="$t('appointment.fields.area')"
                      class="required" dense outlined readonly
                      placeholder=" " suffix="ha" type="number"
                  />
                  <v-text-field
                      v-model="itemSelected.duration" :label="$t('appointment.fields.duration')"
                      :rules="dynamicRules(['require','thanZero','fraction'])"
                      class="required" dense
                      outlined placeholder=" " suffix="hrs" type="number"
                  />
                  <VuetifyDateTime
                      v-model="itemSelected.startDate"
                      :label="$t('appointment.fields.startDate')"
                      :max="itemSelected.endDate" class="required"
                      :rules="true" v-bind:options="optionsDate"/>
                </v-col>
                <v-col cols="12" md="6" class="pb-0">
                  <v-text-field
                      ref="count"
                      v-model="itemSelected.workerCount" :label="$t('appointment.fields.workerCount')"
                      :rules="dynamicRules(['require','thanZero','integer'])" class="required" dense
                      outlined placeholder=" " type="number"
                  />
                  <v-currency
                      v-model="itemSelected.workerCost"
                      :label="$t('appointment.fields.workerCost')"
                  />
                  <VuetifyDateTime
                      v-model="itemSelected.endDate"
                      :label="$t('appointment.fields.endDate')"
                      :min="itemSelected.startDate" class="required"
                      :rules="true" v-bind:options="optionsDate"/>
                </v-col>
                <v-col cols="12" class="pa-0">
                  <selection-map
                      v-model="itemSelected.locationList"
                      :items="projectTask.locationList"
                      item-text="location.name" item-value="location.id"
                      multiple appointment @startAutoCalculate="autoCalculateAreaTotal"
                      v-if="projectTask"
                  />
                </v-col>
              </v-row>
              <v-divider />
              <v-row class="ml-n6 mr-n6">
                <v-col class="pa-0">
                  <materials/>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('appointment.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('appointment.dialog.save') }}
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
            {{ $t('appointment.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text class="mt-2 text-subtitle-1">{{ $t('appointment.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('appointment.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('appointment.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import Materials from './Materials';
import VCurrency from '@/components/VCurrency';
import SelectionMap from '@/components/SelectionMap';
import VuetifyDateTime from '@/components/VuetifyDateTime';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Appointment',
  components: {VCurrency, SelectionMap, VuetifyDateTime, Materials},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      reset: 'appointment/reset',
      createAppointment: 'appointment/createAppointment',
      editAppointment: 'appointment/editAppointment',
      deleteAppointment: 'appointment/deleteAppointment',
      closeAppointment: 'appointment/closeAppointment'
    }),
    ...mapMutations({
      addOrEdit: 'appointment/addOrEdit',
      cancel: 'appointment/cancel',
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
    },
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.form.resetValidation();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteAppointment(this.item);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.showLoading();
      this.itemSelected.projectTask = {id: this.projectTask.id};
      this.itemSelected.materialAppointmentList = [].concat(
          this.projectTaskEquipmentRequired,
          this.projectTaskMaterialProduced,
          this.projectTaskMaterialRequired
      );
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createAppointment(this.itemSelected) :
          this.editAppointment(this.itemSelected);
      setTimeout(() => this.$refs.form.resetValidation(), 1000);
    },
    autoCalculateAreaTotal() {
      this.itemSelected.area =
          this.itemSelected.locationList.reduce((total, item) => total += parseFloat(item.area), 0).toFixed(3);
    }
  },
  watch: {
    'itemSelected.locationList': 'autoCalculateAreaTotal'
  },
  computed: {
    ...mapGetters({
      optionsDate: 'general/options',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      dynamicRules: 'general/dynamicRules',
      headers: 'appointment/headers',
      addButton: 'appointment/addButton',
      appointmentList: 'appointment/appointmentList',
      appointmentListDialog: 'appointment/appointmentListDialog',
      title: 'appointment/title',
      projectTask: 'appointment/projectTask',
      projectTaskEquipmentRequired: 'appointment/projectTaskEquipmentRequired',
      projectTaskMaterialProduced: 'appointment/projectTaskMaterialProduced',
      projectTaskMaterialRequired: 'appointment/projectTaskMaterialRequired',
    }),
    ...mapState({
      editOrAddState: (state) => state.appointment.editOrAdd,
      itemSelectedState: (state) => state.appointment.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('appointment/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('appointment/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
