<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('role.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('role.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('role.table.list', {title: $t('role.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('role.table.new', {name: $t('role.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="roleList"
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
                  {{ $t('role.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('role.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('role.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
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
                addButton ? $t('role.table.new', {name: $t('role.table.title')}) :
                    !view ? $t('role.table.edit', {name: $t('role.table.title')}) :
                        $t('role.table.view', {name: $t('role.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="mb-3"/>
          <v-card-text>
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row class="mt-0" justify="start">
                <v-col class="pt-2" cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name"
                      :counter="100"
                      :label="$t('role.fields.name')"
                      :rules="lengthRules(100)" class="required"
                      dense outlined
                      placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-data-table :disable-pagination="true"
                            :headers="headersAuthority"
                            :hide-default-footer="true"
                            :items="itemSelected.roleListAuthority"
                            class="elevation-1 table-dense"
                            dense
              >
                <template v-slot:item.name="{ item }">
                  <span>{{ $t('role.select.' + item.text) }}</span>
                </template>
                <template v-slot:item.write="{ item }">
                  <v-checkbox v-model="item.write.selected" class="my-2"
                              dense hide-details="false"
                  />
                </template>
                <template v-slot:item.read="{ item }">
                  <v-checkbox v-model="item.read.selected" class="my-2"
                              dense hide-details="false"
                  />
                </template>
              </v-data-table>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'role.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('role.dialog.save') }}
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
            {{ $t('role.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('role.dialog.message') }}</v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('role.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('role.dialog.accept') }}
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
  name: 'Role',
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
      hasWriter: this.$route.meta.hasWriter,
      breadcrumbs: this.$route.meta.breadcrumbs,
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListRole(),
      this.fetchListAuthority()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListRole: 'role/fetchListRole',
      fetchListAuthority: 'role/fetchListAuthority',
      createRole: 'role/createRole',
      editRole: 'role/editRole',
      deleteRole: 'role/deleteRole',
      reset: 'role/reset'
    }),
    ...mapMutations({
      addOrEdit: 'role/addOrEdit',
      cancel: 'role/cancel',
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
      this.deleteRole(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.roleList, ['name'], 'role')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createRole(this.itemSelected) :
            this.editRole(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      roleList: 'role/roleList',
      authorityList: 'role/authorityList',
      headersAuthority: 'role/headersAuthority',
      headers: 'role/headers',
      addButton: 'role/addButton',
      lengthRules: 'general/lengthRules'
    }),
    ...mapState({
      editOrAddState: (state) => state.role.editOrAdd,
      itemSelectedState: (state) => state.role.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('role/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('role/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
