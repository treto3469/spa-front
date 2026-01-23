<template>
  <v-container class="pa-0" fluid>
    <!--dialog-->
    <v-row justify="center">
      <v-dialog v-model="casualList" max-width="950px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('diseaseCasual.table.list', {title: $t('diseaseCasual.table.title')}) }}
            </span>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('diseaseCasual.table.new', {name: $t('diseaseCasual.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('diseaseCasual.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <!--table-->
          <v-data-table
              :headers="headers"
              :items="diseaseCasualList"
              :items-per-page="5"
              :search="search"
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
                  <v-list-item v-if="hasWriter" @click="editItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-pencil</v-icon>
                      {{ $t('diseaseCasual.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('diseaseCasual.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="casualListDialog">
              {{ $t('general.dialog.close') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="400px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('diseaseCasual.table.new', {name: $t('diseaseCasual.table.title')}) :
                    $t('diseaseCasual.table.edit', {name: $t('diseaseCasual.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12">
                  <v-text-field
                      v-model="itemSelected.name" :counter="200"
                      :label="$t('diseaseCasual.fields.name')" :rules="lengthRules(200)"
                      class="required" dense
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
              {{ $t('diseaseCasual.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('diseaseCasual.dialog.save') }}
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
            {{ $t('diseaseCasual.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('diseaseCasual.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('diseaseCasual.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('diseaseCasual.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'disease-casual',
  mixins: [repeatedElement],
  data() {
    return {
      item: '',
      search: '',
      valid: false,
      dialog: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      createDiseaseCasual: 'diseaseCasual/createDiseaseCasual',
      editDiseaseCasual: 'diseaseCasual/editDiseaseCasual',
      deleteDiseaseCasual: 'diseaseCasual/deleteDiseaseCasual',
      reset: 'diseaseCasual/reset'
    }),
    ...mapMutations({
      addOrEdit: 'diseaseCasual/addOrEdit',
      cancel: 'diseaseCasual/cancel',
      casualListDialog: 'diseaseCasual/casualListDialog'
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
      this.deleteDiseaseCasual(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.diseaseCasualList, ['name'], 'diseaseCasual')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createDiseaseCasual() :
            this.editDiseaseCasual();
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      diseaseCasualList: 'diseaseCasual/diseaseCasualList',
      lengthRules: 'general/lengthRules',
      headers: 'diseaseCasual/headers',
      addButton: 'diseaseCasual/addButton',
      casualList: 'diseaseCasual/casualList'
    }),
    ...mapState({
      editOrAddState: (state) => state.diseaseCasual.editOrAdd,
      itemSelectedState: (state) => state.diseaseCasual.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('diseaseCasual/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('diseaseCasual/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
