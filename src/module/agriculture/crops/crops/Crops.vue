<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('crops.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('crops.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('crops.table.list', {title: $t('crops.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('crops.table.new', {name: $t('crops.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="cropsList"
          :items-per-page="10"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.cropType="{ item }">
          <span>{{ $t('crops.select.' + item.cropType) }}</span>
        </template>
        <template v-slot:item.action="{ item }">
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile
                 @click="showTaskList(item)">
            <v-icon class="mr-2">mdi-view-list</v-icon>
            {{ $t('cropsActivity.table.title') }}
          </v-btn>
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
                  {{ $t('crops.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('crops.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <crops-modal/>
    <!--dialog confirm deleted-->
    <v-row justify="center">
      <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">
            <v-icon class="mr-2" color="error">mdi-alert</v-icon>
            {{ $t('crops.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('crops.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('crops.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('crops.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--CropsActivity List-->
    <v-row justify="center">
      <v-dialog v-model="cropsActivityList" max-width="1000px" persistent scrollable>
        <v-card>
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('crops.table.list', {title: $t('cropsActivity.table.title')}) }}:
              <span style="color: blue;">"{{ itemSelected.cropName }}"</span>
            </span>
            <v-spacer/>
            <v-text-field
                v-model="searchView" :hide-details="true"
                :label="$t('crops.table.search')" class="search" clearable dense
                full-width outlined
                prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <crops-activity :search-view="searchView" :view="cropsActivityList"/>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="hideTaskList">
              {{ $t('crops.dialog.cancel') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import Breadcrumbs from '@/components/Breadcrumbs';
import CropsActivity from '../crops-activity/CropsActivity';
import CropsModal from '@/module/agriculture/crops/crops/CropsModal';
import cropsMethod from '@/module/agriculture/crops/crops/mixxin/cropsMethod';

export default {
  name: 'Crops',
  mixins: [cropsMethod],
  components: {
    CropsModal,
    Breadcrumbs,
    CropsActivity
  },
  data() {
    return {
      search: '',
      searchView: '',
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListPhenotypes(),
      this.fetchListUnits(),
      this.fetchListCrops()
    ]).then(() => this.hideLoading());
  },
  methods: {
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteCrops(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    showTaskList(item) {
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.cropsActivityList = true;
      this.$store.commit('cropsActivity/SET_CROPS_ACTIVITY_LIST_CROP', {id: item.id});
    },
    hideTaskList() {
      this.cropsActivityList = false;
      this.cancel(this.oldStateItem);
    },
  }
};
</script>

<style scoped>
.enbebed-table {
  padding: 0;
}
</style>
