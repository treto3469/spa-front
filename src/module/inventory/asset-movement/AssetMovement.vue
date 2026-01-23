<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('assetMovement.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('assetMovement.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('assetMovement.table.list', {title: $t('assetMovement.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('assetMovement.table.new', {name: $t('assetMovement.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="assetMovementList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.postingDate="{ item }">
          <label> {{ item.postingDate | formatDate }}</label>
        </template>
        <template v-slot:item.projectTask="{ item }">
          <label> {{ item.projectTask.title }}</label>
        </template>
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
                  {{ $t('assetMovement.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('assetMovement.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('assetMovement.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="500px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('assetMovement.table.new', {name: $t('assetMovement.table.title')}) :
                    !view ? $t('assetMovement.table.edit', {name: $t('assetMovement.table.title')}) :
                        $t('assetMovement.table.view', {name: $t('assetMovement.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col class="pb-0" cols="12">
                  <v-text-field
                      v-if="view" :label="$t('assetMovement.fields.postingDate')"
                      :rules="requireRules"
                      :value="itemSelected.postingDate | formatDate('YYYY-MM-DD')" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-menu
                      v-if="!view" ref="menu1"
                      :close-on-content-click="true" max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('assetMovement.fields.postingDate')"
                          :rules="requireRules"
                          :value="itemSelected.postingDate | formatDate('YYYY-MM-DD')"
                          class="required" dense outlined placeholder=" "
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.postingDate" no-title
                                   @input="menu1 = false"
                    />
                  </v-menu>
                  <v-autocomplete
                      v-model="itemSelected.projectTask" :clearable="!view"
                      :items="projectsTasks" :label="$t('assetMovement.fields.projectTask')"
                      :rules="selectRule" class="required" dense
                      item-text="name1" item-value="id"
                      outlined placeholder=" " return-object
                  />
                  <v-autocomplete
                      ref="autoComplete" v-model="itemSelected.assetMovementDetail"
                      :append-outer-icon="itemSelected.assetMovementDetail ? 'mdi-plus' : ''"
                      :clearable="!view"
                      :items="assetList"
                      :label="$t('assetMovement.fields.assetMovementDetailList')" class="required add-buttom"
                      dense item-text="name"
                      outlined
                      placeholder=" " return-object @click:append-outer="addAsset"
                  />
                </v-col>
                <v-col class="pt-0" cols="12">
                  <v-data-table
                      v-if="itemSelected.assetMovementDetailList.length !== 0"
                      :headers="headersDetails"
                      :items="itemSelected.assetMovementDetailList"
                  >
                    <template v-slot:item.asset.assetOwner="{ item }">
                      <label> {{ $t('asset.select.' + item.asset.assetOwner) }}</label>
                    </template>
                    <template v-slot:item.action="{ item }">
                      <v-icon v-if="!view" small @click="deleteAsset(item)">mdi-delete
                      </v-icon>
                    </template>
                  </v-data-table>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'assetMovement.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('assetMovement.dialog.save') }}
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
            {{ $t('assetMovement.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('assetMovement.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('assetMovement.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('assetMovement.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import Breadcrumbs from '@/components/Breadcrumbs';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'AssetMovement',
  components: {Breadcrumbs},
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
      this.fetchListAssetMovement(),
      this.fetchListProjectTasks(),
      this.fetchListAsset()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListProjectTasks: 'projectsTask/fetchListProjectTasks',
      fetchListAsset: 'asset/fetchListAsset',
      fetchListAssetMovement: 'assetMovement/fetchListAssetMovement',
      createAssetMovement: 'assetMovement/createAssetMovement',
      editAssetMovement: 'assetMovement/editAssetMovement',
      deleteAssetMovement: 'assetMovement/deleteAssetMovement',
      reset: 'assetMovement/reset'
    }),
    ...mapMutations({
      addOrEdit: 'assetMovement/addOrEdit',
      cancel: 'assetMovement/cancel',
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
      this.hideLoading();
      this.deleteAssetMovement(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.addAsset();
      this.hideLoading();
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createAssetMovement(this.itemSelected) :
          this.editAssetMovement(this.itemSelected);
    },
    addAsset() {
      if (this.itemSelected.assetMovementDetail !== '' && this.itemSelected.assetMovementDetail !== undefined) {
        const val = this.itemSelected.assetMovementDetailList
            .filter((o) => o.asset.id === this.itemSelected.assetMovementDetail.id);
        if (val.length === 0) {
          this.itemSelected.assetMovementDetailList.push({asset: this.itemSelected.assetMovementDetail});
        }
      }
      this.itemSelected.assetMovementDetail = '';
      this.$refs.autoComplete.reset();
    },
    deleteAsset(item) {
      this.itemSelected.assetMovementDetailList =
          this.itemSelected.assetMovementDetailList
              .filter((o) => o.asset.id !== item.asset.id);
    }
  },
  computed: {
    ...mapGetters({
      assetList: 'asset/assetList',
      projectTaskList: 'projectsTask/projectTaskListAll',
      assetMovementList: 'assetMovement/assetMovementList',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      headers: 'assetMovement/headers',
      headersDetails: 'assetMovement/headersDetails',
      addButton: 'assetMovement/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.assetMovement.editOrAdd,
      itemSelectedState: (state) => state.assetMovement.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('assetMovement/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('assetMovement/SET_ITEM_SELECTED', {data});
      }
    },
    projectsTasks() {
      return this.projectTaskList.map((x) => {
        return {
          ...x,
          name1: `${x.title} --> ${x.project.name}`
        };
      });
    },
    disableSave() {
      if (!this.valid) {
        return true;
      } else {
        if (this.itemSelected.assetMovementDetail && this.valid) {
          return false;
        } else {
          return !(this.itemSelected.assetMovementDetailList.length !== 0);
        }

      }
    },
  }
};
</script>
