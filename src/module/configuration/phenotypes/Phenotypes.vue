<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('phenotypes.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('phenotypes.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('phenotypes.table.list', {title: $t('phenotypes.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('phenotypes.table.new', {name: $t('phenotypes.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="listPhenotypes"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.varietyList="{ item }">
          <v-chip v-for="ele in item.varietyList" v-bind:key="ele.id" class="ma-2" outlined>
            {{ ele.variety.name + ' - ' + ele.variety.crop.cropName }}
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
                  {{ $t('phenotypes.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('phenotypes.table.delete') }}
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
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('phenotypes.table.new', {name: $t('phenotypes.table.title')}) :
                    $t('phenotypes.table.edit', {name: $t('phenotypes.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="start">
                <v-col class="pb-0">
                  <v-text-field
                      v-model="itemSelected.name" :counter="80"
                      :label="$t('phenotypes.fields.name')"
                      :rules="lengthRules(80)" class="required mt-2"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row justify="start">
                <v-col class="pt-0">
                  <v-select
                      v-model="itemSelected.crop" :items="cropsList"
                      :label="$t('phenotypes.fields.select')"
                      item-text="cropName"
                      dense outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="itemSelected.variety"
                      :items="itemSelected.crop ? itemSelected.crop.varietyList : []"
                      :label="$t('phenotypes.fields.varietyList')"
                      item-text="name" placeholder=" "
                      dense outlined return-object
                  />
                  <v-btn color="primary" small tile @click="saveCrop">
                    {{ $t('phenotypes.dialog.save') }}
                  </v-btn>
                </v-col>
                <v-col class="pt-0">
                  <v-checkbox
                    v-model="itemSelected.lastOrder"
                    :label="$t('phenotypes.fields.lastOrder')"
                  />
                  <v-text-field
                      v-model="itemSelected.days" type="number"
                      :label="$t('phenotypes.fields.days')"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row class="ml-n6 mr-n6">
                <v-col class="pa-0 ">
                  <v-data-table
                      hide-default-footer
                      :items="itemSelected.varietyList"
                      :headers="headersCrops"
                  >
                    <template v-slot:item.action="{ item }">
                      <v-icon @click="deletedCrop(item)">mdi-delete</v-icon>
                    </template>
                    <template v-slot:item.lastOrder="props">
                      <v-edit-dialog
                          :return-value.sync="props.item.lastOrder"
                          :cancel-text="$t('phenotypes.dialog.cancel')"
                          :save-text="$t('phenotypes.dialog.save')"
                          large persistent
                      >
                        <div>
                          <v-icon v-if="props.item.lastOrder" class="ml-6" color="green darken-1">
                            mdi-checkbox-marked-circle
                          </v-icon>
                          <v-icon v-else class="ml-6" color="red darken-1">
                            mdi-close-circle
                          </v-icon>
                          <v-icon small class="ml-2">mdi-pencil</v-icon>
                        </div>
                        <template v-slot:input>
                          <div class="mt-4 title">
                            {{ $t('phenotypes.table.edit', {name: ''}) }}
                          </div>
                          <v-checkbox
                              :label="$t('phenotypes.fields.lastOrder')"
                              v-model="props.item.lastOrder" placeholder=" "
                              single-line autofocus dense outlined
                          />
                        </template>
                      </v-edit-dialog>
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
              {{ $t('phenotypes.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('phenotypes.dialog.save') }}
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
            {{ $t('phenotypes.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">
            {{ $t('phenotypes.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('phenotypes.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('phenotypes.dialog.accept') }}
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
  name: 'Phenotypes',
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
      this.fetchListCrops(),
      this.fetchListPhenotypes()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListPhenotypes: 'phenotypes/fetchListPhenotypes',
      createPhenotypes: 'phenotypes/createPhenotypes',
      editPhenotypes: 'phenotypes/editPhenotypes',
      deletePhenotypes: 'phenotypes/deletePhenotypes',
      reset: 'phenotypes/reset'
    }),
    ...mapMutations({
      addOrEdit: 'phenotypes/addOrEdit',
      cancel: 'phenotypes/cancel',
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
      this.deletePhenotypes(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.listPhenotypes, ['name'], 'phenotypes')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createPhenotypes(this.itemSelected) :
            this.editPhenotypes(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    },
    saveCrop() {
      if (this.itemSelected.crop && this.itemSelected.variety && parseInt(this.itemSelected.days) > 0) {
        this.itemSelected.varietyList.push({
          idT: Math.random(),
          variety: this.itemSelected.variety,
          days: parseInt(this.itemSelected.days),
          order: this.listPhenotypes.length,
          lastOrder: this.itemSelected.lastOrder ? this.itemSelected.lastOrder : false
        });
        this.itemSelected.variety = null;
        this.itemSelected.days = 0;
      }
    },
    deletedCrop(item) {
      item.idT ?
          this.itemSelected.varietyList = this.itemSelected.varietyList.filter((f) => f.idT !== item.idT) :
          this.itemSelected.varietyList = this.itemSelected.varietyList.filter((f) => f.id !== item.id);
    }
  },
  computed: {
    ...mapGetters({
      listPhenotypes: 'phenotypes/listPhenotypes',
      lengthRules: 'general/lengthRules',
      dynamicRules: 'general/dynamicRules',
      multiSelectRule: 'general/multiSelectRule',
      headers: 'phenotypes/headers',
      headersCrops: 'phenotypes/headersCrops',
      cropsList: 'crops/cropsList',
      addButton: 'phenotypes/addButton'
    }),
    ...mapState({
      editOrAddState: (state) => state.phenotypes.editOrAdd,
      itemSelectedState: (state) => state.phenotypes.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('phenotypes/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('phenotypes/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
