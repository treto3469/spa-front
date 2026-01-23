<template>
  <v-container class="pa-0" fluid>
    <!--dialog-->
    <v-row justify="center">
      <v-dialog v-model="statusList" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('plagueStatus.table.list', {title: $t('plagueStatus.table.title')}) }}:
              <span style="color: blue;">"{{ plagueItem.name }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-card-title small>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('plagueStatus.table.new', {name: $t('plagueStatus.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('plagueStatus.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <!--table-->
          <v-data-table
              :headers="headers"
              :items="plagueStatusList"
              :items-per-page="5"
              :search="search"
          >
            <template v-slot:item.insectStatus="{ item }">
              {{ $t(`plagueStatus.select.` + item.insectStatus) }}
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
                      {{ $t('plagueStatus.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('plagueStatus.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="statusListDialog">
              {{ $t('general.dialog.close') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('plagueStatus.table.new', {name: $t('plagueStatus.table.title')}) :
                    $t('plagueStatus.table.edit', {name: $t('plagueStatus.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('plagueStatus.fields.name')" :rules="lengthRules(100)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.insectStatus" :items="select"
                      :label="$t('plagueStatus.fields.insectStatus')" :rules="requireRules" class="required"
                      dense item-text="text"
                      item-value="value" outlined placeholder=" "
                  />
                  <v-file-input
                      v-model="itemSelected.file"
                      :label="$t('plagueStatus.fields.image')"
                      :placeholder="itemSelected.image ? itemSelected.image : ''" accept="image/*" dense outlined
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-skeleton-loader v-if="!itemSelected.image" type="image"/>
                  <v-img
                      v-if="itemSelected.image"
                      :lazy-src="`${server}/api/attachments/Plague/${itemSelected.imageType}/${itemSelected.image}`"
                      :src="`${server}/api/attachments/Plague/${itemSelected.imageType}/${itemSelected.image}`"
                      aspect-ratio="1" class="grey lighten-2"
                      contain max-height="300" max-width="400px"
                  >
                    <template v-slot:placeholder>
                      <v-row align="center" class="fill-height ma-0" justify="center">
                        <v-progress-circular color="grey lighten-5" indeterminate/>
                      </v-row>
                    </template>
                    <v-row align="end">
                      <v-col class="fill-height">
                        <v-btn class="mx-2" color="danger" fab rounded @click="deleteImage">
                          <v-icon dark>mdi-delete</v-icon>
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-img>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('plagueStatus.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('plagueStatus.dialog.save') }}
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
            {{ $t('plagueStatus.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('plagueStatus.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('plagueStatus.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('plagueStatus.dialog.accept') }}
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
  name: 'plague-status',
  mixins: [repeatedElement],
  created() {
    this.reset();
  },
  data() {
    return {
      item: '',
      search: '',
      valid: false,
      dialog: false,
      oldStateItem: {},
      server: process.env.VUE_APP_BACK_API,
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      createPlagueStatus: 'plagueStatus/createPlagueStatus',
      editPlagueStatus: 'plagueStatus/editPlagueStatus',
      deletePlagueStatus: 'plagueStatus/deletePlagueStatus',
      deleteImage: 'plagueStatus/deleteImage',
      reset: 'plagueStatus/reset'
    }),
    ...mapMutations({
      addOrEdit: 'plagueStatus/addOrEdit',
      cancel: 'plagueStatus/cancel',
      statusListDialog: 'plagueStatus/statusListDialog'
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
      this.deletePlagueStatus(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.itemSelected.plague = {
        id: this.plagueItem.id,
        name: this.plagueItem.name,
        description: this.plagueItem.description,
        scientificName: this.plagueItem.scientificName
      };
      if (!this.repeatedElement(this.itemSelected, this.plagueStatusList, ['name'], 'plagueStatus')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createPlagueStatus() :
            this.editPlagueStatus();
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      plagueItem: 'plague/itemSelected',
      statusList: 'plagueStatus/statusList',
      addButton: 'plagueStatus/addButton',
      plagueStatusList: 'plagueStatus/plagueStatusList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'plagueStatus/headers',
      select: 'plagueStatus/select'
    }),
    ...mapState({
      editOrAddState: (state) => state.plagueStatus.editOrAdd,
      itemSelectedState: (state) => state.plagueStatus.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('plagueStatus/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('plagueStatus/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
