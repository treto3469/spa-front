<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('agricultureCriteria.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('agricultureCriteria.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{
            $t('agricultureCriteria.table.list', {title: $t('agricultureCriteria.table.title')})
          }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('agricultureCriteria.table.new', {name: $t('agricultureCriteria.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="listAgriculture"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.criteriaTypeList="{ item }">
          <v-chip v-for="ele in item.criteriaTypeList" v-bind:key="ele.id" class="ma-2" outlined>
            {{ $t(`agricultureCriteria.select.` + ele) }}
          </v-chip>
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
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('agricultureCriteria.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('agricultureCriteria.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="400px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('agricultureCriteria.table.new', {name: $t('agricultureCriteria.table.title')}) :
                    $t('agricultureCriteria.table.edit', {name: $t('agricultureCriteria.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-text-field
                    v-model="itemSelected.name" :counter="80"
                    :label="$t('agricultureCriteria.fields.name')"
                    :rules="lengthRules(80)" class="required mt-2"
                    dense
                    outlined placeholder=" "
                />
                <v-select
                    v-model="itemSelected.criteriaTypeList" :items="items"
                    :label="$t('agricultureCriteria.fields.select')"
                    :rules="multiSelectRule" class="required"
                    dense item-text="state"
                    item-value="value"
                    multiple outlined placeholder=" "
                />
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('agricultureCriteria.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('agricultureCriteria.dialog.save') }}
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
            {{ $t('agricultureCriteria.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">
            {{ $t('agricultureCriteria.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('agricultureCriteria.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('agricultureCriteria.dialog.accept') }}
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
  name: 'AgricultureCriteria',
  components: {Breadcrumbs},
  mixins: [repeatedElement],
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
      this.fetchListAgricultureCriteria()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListAgricultureCriteria: 'agricultureCriteria/fetchListAgricultureCriteria',
      createAgricultureCriteria: 'agricultureCriteria/createAgricultureCriteria',
      editAgricultureCriteria: 'agricultureCriteria/editAgricultureCriteria',
      deleteAgricultureCriteria: 'agricultureCriteria/deleteAgricultureCriteria',
      reset: 'agricultureCriteria/reset'
    }),
    ...mapMutations({
      addOrEdit: 'agricultureCriteria/addOrEdit',
      cancel: 'agricultureCriteria/cancel',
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
      this.deleteAgricultureCriteria(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.listAgriculture, ['name'], 'agricultureCriteria')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createAgricultureCriteria(this.itemSelected) :
            this.editAgricultureCriteria(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      listAgriculture: 'agricultureCriteria/listAgriculture',
      lengthRules: 'general/lengthRules',
      multiSelectRule: 'general/multiSelectRule',
      headers: 'agricultureCriteria/headers',
      items: 'agricultureCriteria/items',
      addButton: 'agricultureCriteria/addButton'
    }),
    ...mapState({
      editOrAddState: (state) => state.agricultureCriteria.editOrAdd,
      itemSelectedState: (state) => state.agricultureCriteria.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('agricultureCriteria/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('agricultureCriteria/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
