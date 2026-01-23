<template>
  <v-container fluid>
    <template v-if="!addGroup">
      <v-app-bar flat>
        <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
          {{ $t('itemGroup.table.title') }}
        </v-toolbar-title>
        <v-row justify="center">
          <v-text-field
              v-model="search" :hide-details="true"
              :label="$t('itemGroup.table.search')" class="search" clearable dense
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
          <span class="mr-10"> {{ $t('itemGroup.table.list', {title: $t('itemGroup.table.title')}) }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('itemGroup.table.new', {name: $t('itemGroup.table.title')}) }}
          </v-btn>
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="itemGroupList"
            :items-per-page="15"
            :search="search"
            class="elevation-1"
        >
          <template v-slot:item.isGroup="{ item }">
            <v-icon v-if="item.isGroup" class="ml-6" color="green darken-1">
              mdi-checkbox-marked-circle
            </v-icon>
            <v-icon v-if="!item.isGroup" class="ml-6" color="red darken-1">
              mdi-close-circle
            </v-icon>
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
                    {{ $t('itemGroup.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('itemGroup.table.delete') }}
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
              {{ $t('itemGroup.dialog.title') }}
            </v-card-title>
            <v-divider/>
            <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('itemGroup.dialog.message') }}
            </v-card-text>
            <v-divider/>
            <v-card-actions class="card-action">
              <v-spacer/>
              <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
                {{ $t('itemGroup.dialog.cancel') }}
              </v-btn>
              <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
                {{ $t('itemGroup.dialog.accept') }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="750px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('itemGroup.table.new', {name: $t('itemGroup.table.title')}) :
                    $t('itemGroup.table.edit', {name: $t('itemGroup.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('itemGroup.fields.name')" :rules="lengthRules(100)" class="required"
                      dense outlined placeholder=" "
                  />
                  <v-autocomplete
                      v-model="itemSelected.parent" :items="parentList"
                      :label="$t('itemGroup.fields.parent')" dense item-text="name" outlined
                      placeholder=" " return-object
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-checkbox
                      v-model="itemSelected.isGroup"
                      :label="$t('itemGroup.fields.isGroup')"
                  />
                  <v-text-field
                      v-model="itemSelected.comments"
                      :label="$t('itemGroup.fields.comments')" dense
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
              {{ $t('itemGroup.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('itemGroup.dialog.save') }}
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
  name: 'ItemGroup',
  mixins: [repeatedElement],
  components: {Breadcrumbs},
  props: {
    addGroup: {
      type: Boolean,
      default: false
    }
  },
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
    if (!this.addGroup) {
      this.showLoading();
      this.reset();
      Promise.all([
        this.fetchListItemGroup()
      ]).then(() => this.hideLoading());
    }
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListItemGroup: 'itemGroup/fetchListItemGroup',
      createItemGroup: 'itemGroup/createItemGroup',
      editItemGroup: 'itemGroup/editItemGroup',
      deleteItemGroup: 'itemGroup/deleteItemGroup',
      reset: 'itemGroup/reset',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'itemGroup/addOrEdit',
      cancel: 'itemGroup/cancel',
    }),
    editItem(item) {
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
      this.deleteItemGroup(this.item.id);
      this.dialog = false;
      if (this.item.isGroup) {
        this.fetchListItemGroup();
      }
      this.item = '';
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (this.itemSelected.parent) {
        if (this.itemSelected.parent.id === '' || this.itemSelected.parent.id === undefined) {
          this.itemSelected.parent = null;
        } else {
          if (this.find(this.itemSelected, this.itemSelected.parent, false)) {
            this.showNotify({text: this.$i18n.t('itemGroup.notification.cycleError'), type: 'error'});
            return;
          }
        }
      }
      if (!this.repeatedElement(this.itemSelected, this.itemGroupList, ['name'], 'itemGroup')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createItemGroup(this.itemSelected) :
            this.editItemGroup(this.itemSelected);
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      itemGroupList: 'itemGroup/itemGroupList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'itemGroup/headers',
      addButton: 'itemGroup/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.itemGroup.editOrAdd,
      itemSelectedState: (state) => state.itemGroup.itemSelected
    }),
    parentList() {
      const id = this.itemSelected.id;
      return this.itemGroupList.filter((o) => (o.isGroup && o.id !== id));
    },
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('itemGroup/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('itemGroup/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
