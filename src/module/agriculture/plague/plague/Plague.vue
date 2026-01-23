<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('plague.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('plague.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('plague.table.list', {title: $t('plague.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('plague.table.new', {name: $t('plague.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="plagueList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.action="{ item }">
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="statusPlague(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('plagueStatus.table.title') }}
          </v-btn>
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="statusDamage(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('plagueDamage.table.title') }}
          </v-btn>
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="variantDamage(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('plagueDamageVariants.table.title') }}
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
                  {{ $t('plague.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('plague.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="1000px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('plague.table.new', {name: $t('plague.table.title')}) :
                    $t('plague.table.edit', {name: $t('plague.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col class="pb-0" cols="12" md="7">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('plague.fields.name')" :rules="lengthRules(100)"
                      class="required"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.scientificName"
                      :label="$t('plague.fields.scientificName')" :rules="requireRules"
                      class="required"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.commonName"
                      :label="$t('plague.fields.commonName')"
                      dense outlined placeholder=" "
                  />
                  <v-file-input
                      v-model="itemSelected.file"
                      :label="$t('plague.fields.image')"
                      :placeholder="itemSelected.image ? itemSelected.image : ''" accept="image/*"
                      dense outlined
                  />
                </v-col>
                <v-col class="pb-0" cols="12" md="5">
                  <v-skeleton-loader v-if="!itemSelected.image" type="image"/>
                  <v-img
                      v-if="itemSelected.image"
                      :lazy-src="`${server}/api/attachments/Plague/${itemSelected.imageType}/${itemSelected.image}`"
                      :src="`${server}/api/attachments/Plague/${itemSelected.imageType}/${itemSelected.image}`"
                      aspect-ratio="1" class="grey lighten-2" contain max-height="300"
                      max-width="400px"
                  >
                    <template v-slot:placeholder>
                      <v-row align="center" class="fill-height ma-0" justify="center">
                        <v-progress-circular color="grey lighten-5" indeterminate/>
                      </v-row>
                    </template>
                    <v-row align="end">
                      <v-col class="fill-height">
                        <v-btn v-if="!view" class="mx-2" color="danger" fab rounded @click="deleteImage">
                          <v-icon dark>mdi-delete</v-icon>
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-img>
                </v-col>
              </v-row>
              <v-row justify="space-around">
                <v-col class="pt-0 text-center" cols="12" md="6">
                  <span class="display-1">{{ $t('plague.fields.description') }}</span>
                  <tiptap-vuetify
                      v-model="itemSelected.description" :editor-properties="{ editable: !view}"
                      :extensions="extensions"
                      :placeholder="$t('plague.fields.write-something')"
                      class="text-left"
                  />
                </v-col>
                <v-col class="pt-0 text-center" cols="12" md="6">
                  <span class="display-1">{{ $t('plague.fields.controlDescription') }}</span>
                  <tiptap-vuetify
                      v-model="itemSelected.controlDescription"
                      :editor-properties="{ editable: !view}"
                      :extensions="extensions" :placeholder="$t('plague.fields.write-something')"
                      class="text-left"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'plague.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('plague.dialog.save') }}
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
            {{ $t('plague.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('plague.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('plague.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('plague.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--component Status-->
    <plague-status/>
    <!--component Damage-->
    <plague-damage/>
    <!--component Variant-->
    <plague-damage-variants/>
  </v-container>
</template>

<script>
import {
  Blockquote,
  Bold,
  BulletList,
  Code,
  HardBreak,
  Heading,
  History,
  HorizontalRule,
  Italic,
  Link,
  ListItem,
  OrderedList,
  Paragraph,
  Strike,
  TiptapVuetify,
  Underline
} from 'tiptap-vuetify';
import Breadcrumbs from '@/components/Breadcrumbs';
import repeatedElement from '@/mixins/repeatedElement';
import PlagueStatus from '../plague-status/PlagueStatus.vue';
import PlagueDamage from '../plague-damage/PlagueDamage.vue';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
import PlagueDamageVariants from '../plague-variants/PlagueDamageVariants.vue';

export default {
  name: 'Plague',
  mixins: [repeatedElement],
  components: {
    Breadcrumbs,
    TiptapVuetify,
    PlagueStatus,
    PlagueDamage,
    PlagueDamageVariants
  },
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      extensions: [
        History,
        Blockquote,
        Link,
        Underline,
        Strike,
        Italic,
        ListItem,
        BulletList,
        OrderedList,
        [Heading, {options: {levels: [1, 2, 3]}}],
        Bold,
        Code,
        HorizontalRule,
        Paragraph,
        HardBreak
      ],
      oldStateItem: {},
      server: process.env.VUE_APP_BACK_API,
      hasWriter: this.$route.meta.hasWriter
    };
  },
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListPlague(),
      this.fetchListDisease(),
      this.fetchListCrops()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListPlague: 'plague/fetchListPlague',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListDisease: 'disease/fetchListDisease',
      fetchListPlagueStatus: 'plagueStatus/fetchListPlagueStatus',
      fetchListPlagueDamage: 'plagueDamage/fetchListPlagueDamage',
      fetchListPlagueDamageVariants: 'plagueDamageVariants/fetchListPlagueDamageVariants',
      createPlague: 'plague/createPlague',
      editPlague: 'plague/editPlague',
      deletePlague: 'plague/deletePlague',
      deleteImage: 'plague/deleteImage',
      reset: 'plague/reset'
    }),
    ...mapMutations({
      addOrEdit: 'plague/addOrEdit',
      cancel: 'plague/cancel',
      statusListDialog: 'plagueStatus/statusListDialog',
      damageListDialog: 'plagueDamage/damageListDialog',
      variantListDialog: 'plagueDamageVariants/variantListDialog',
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
      this.deletePlague(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.plagueList, ['name', 'scientificName'], 'plague')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createPlague(this.itemSelected) :
            this.editPlague(this.itemSelected);
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    },
    statusPlague(item) {
      this.itemSelected = item;
      this.fetchListPlagueStatus(item.plagueStatusList);
      this.statusListDialog();
    },
    statusDamage(item) {
      this.itemSelected = item;
      this.fetchListPlagueDamage(item.plagueDamageList);
      this.damageListDialog();
    },
    variantDamage(item) {
      this.itemSelected = item;
      this.fetchListPlagueStatus(item.plagueStatusList);
      this.fetchListPlagueDamage(item.plagueDamageList);
      this.fetchListPlagueDamageVariants(item.plagueDamageVariantsList);
      this.variantListDialog();
    },
  },
  computed: {
    ...mapGetters({
      plagueList: 'plague/plagueList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'plague/headers',
      addButton: 'plague/addButton',
    }),
    ...mapState({
      editOrAddState: (state) => state.plague.editOrAdd,
      itemSelectedState: (state) => state.plague.itemSelected,
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('plague/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('plague/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
<style>
.tiptap-vuetify-editor__content {
  min-height: 250px;
}
</style>
