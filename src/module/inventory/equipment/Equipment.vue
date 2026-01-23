<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('equipment.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('equipment.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('equipment.table.list', {title: $t('equipment.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('equipment.table.new', {name: $t('equipment.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="equipmentList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.tab="{ item }">
          <span class="text-capitalize">{{
              $t(item.tab === 1 ? 'equipment.group.model' :
                  item.tab === 2 ? 'equipment.group.type' : 'equipment.group.group')
            }}</span>
        </template>
        <template v-slot:item.action="{ item }">
          <v-menu bottom left offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn v-bind="attrs" v-on="on" dark icon>
                <v-icon color="grey">mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list dense min-width="150px">
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('equipment.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('equipment.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="450px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('equipment.table.new', {name: $t('equipment.table.title')}) :
                    $t('equipment.table.edit', {name: $t('equipment.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-col cols="12">
                  <v-select
                      v-model="itemSelected.tab" :disabled="!addButton"
                      :items="groupType" :label="$t('equipment.fields.group')"
                      :rules="requireRules" class="required"
                      dense item-text="text"
                      item-value="value" outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('equipment.fields.name')"
                      :rules="lengthRules(100)" class="required"
                      dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-if="itemSelected.tab === 3" v-model="itemSelected.type"
                      :items="equipmentTypeList"
                      :label="$t('equipment.fields.type')" :rules="requireRules"
                      class="required" dense
                      item-text="name" item-value="name"
                      outlined placeholder=" "
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn v-if="hasWriter" class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('equipment.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="hasWriter" :disabled="!valid" class="px-5" color="primary" small tile
                   @click="save">
              {{ $t('equipment.dialog.save') }}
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
            {{ $t('equipment.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('equipment.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('equipment.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('equipment.dialog.accept') }}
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
  name: 'Equipment',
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
      this.fetchListEquipmentGroup(),
      this.fetchListEquipmentModel(),
      this.fetchListEquipmentType()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListEquipmentGroup: 'equipment/fetchListEquipmentGroup',
      fetchListEquipmentModel: 'equipment/fetchListEquipmentModel',
      fetchListEquipmentType: 'equipment/fetchListEquipmentType',
      createEquipment: 'equipment/createEquipment',
      editEquipment: 'equipment/editEquipment',
      deleteEquipment: 'equipment/deleteEquipment',
      reset: 'equipment/reset'
    }),
    ...mapMutations({
      addOrEdit: 'equipment/addOrEdit',
      cancel: 'equipment/cancel',
    }),
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteEquipment(this.item);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.form.reset();
    },
    save() {
      if (!this.repeatedElement(this.itemSelected,
          this.itemSelected.tab === 1 ?
              this.equipmentModelList :
              this.itemSelected.tab === 2 ?
                  this.equipmentTypeList :
                  this.equipmentGroupList,
          ['name'], 'equipment')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createEquipment() :
            this.editEquipment();
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      equipmentList: 'equipment/equipmentList',
      equipmentGroupList: 'equipment/equipmentGroupList',
      equipmentModelList: 'equipment/equipmentModelList',
      equipmentTypeList: 'equipment/equipmentTypeList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'equipment/headers',
      groupType: 'equipment/groupType',
      addButton: 'equipment/addButton'
    }),
    ...mapState({
      editOrAddState: (state) => state.equipment.editOrAdd,
      itemSelectedState: (state) => state.equipment.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('equipment/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('equipment/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
