<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('disease.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('disease.table.search')" class="search"
            clearable dense
            full-width prepend-inner-icon="mdi-magnify" rounded single-line solo
        />
      </v-row>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('disease.table.list', {title: $t('disease.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('disease.table.new', {name: $t('disease.table.title')}) }}
        </v-btn>
        <v-spacer/>
        <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="casualListDialog">
          <v-icon left small>mdi-view-list</v-icon>
          {{ $t('diseaseCasual.table.title') }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="diseaseList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.causes="{ item }">
           <span class="d-inline-block text-truncate" style="max-width: 150px;">
             {{ item.causes }}
           </span>
        </template>
        <template v-slot:item.action="{ item }">
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="variantDamage(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('diseaseDamageVariants.table.title') }}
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
                  {{ $t('disease.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('disease.table.delete') }}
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
                addButton ? $t('disease.table.new', {name: $t('disease.table.title')}) :
                    $t('disease.table.edit', {name: $t('disease.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.name" :counter="100"
                      :label="$t('disease.fields.name')" :rules="lengthRules(100)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.cycle"
                      :label="$t('disease.fields.cycle')" dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.penetrationPathWayList"
                      :items="penetrationPathWayList"
                      :label="$t('disease.fields.penetrationPathWayList')" dense item-text="text"
                      item-value="value" multiple
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.disseminationPenetrationPathWayList"
                      :items="disseminationPenetrationPathWayList"
                      :label="$t('disease.fields.disseminationPenetrationPathWayList')" dense item-text="text"
                      item-value="value" multiple
                      outlined placeholder=" "
                  />
                  <v-textarea
                      v-model="itemSelected.causes"
                      :label="$t('disease.fields.causes')" dense
                      outlined placeholder=" "
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.fieldDistribution"
                      :label="$t('disease.fields.fieldDistribution')"
                      dense outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.treatmentPeriod"
                      :label="$t('disease.fields.treatmentPeriod')" dense disabled
                      outlined
                      placeholder=" " type="number"
                  />
                  <v-select
                      v-model="itemSelected.disseminationPathwayList"
                      :items="disseminationPathwayList"
                      :label="$t('disease.fields.disseminationPathwayList')" dense item-text="text"
                      item-value="value" multiple
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.diseaseType" :items="diseaseType"
                      :label="$t('disease.fields.diseaseType')" dense item-text="text"
                      item-value="value"
                      outlined placeholder=" "
                  />
                  <v-textarea
                      v-model="itemSelected.inoculumSources"
                      :label="$t('disease.fields.inoculumSources')"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
              <v-row justify="space-around">
                <v-col class="pt-0 text-center" cols="12">
                  <span class="display-1">{{ $t('disease.fields.description') }}</span>
                  <tiptap-vuetify
                      v-model="itemSelected.description" :editor-properties="{ editable: !view}"
                      :extensions="extensions"
                      :placeholder="$t('disease.fields.write-something')"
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
              {{ $t(view ? 'general.dialog.close' : 'disease.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('disease.dialog.save') }}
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
            {{ $t('disease.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('disease.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('disease.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('disease.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--component Crop-->
    <!-- <disease-crop></disease-crop>-->
    <!--component Casual-->
    <disease-casual/>
    <!--component Variant-->
    <disease-damage-variants/>
  </v-container>
</template>

<script>
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';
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
import DiseaseCrop from '../disease-crop/DiseaseCrop.vue';
import DiseaseCasual from '../disease-casual/DiseaseCasual.vue';
import DiseaseDamageVariants from '../disease-variants/DiseaseDamageVariants.vue';

export default {
  name: 'Disease',
  mixins: [repeatedElement],
  components: {
    TiptapVuetify,
    Breadcrumbs,
    DiseaseCrop,
    DiseaseCasual,
    DiseaseDamageVariants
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
      this.fetchListDisease(),
      this.fetchListCrops(),
      this.fetchListPlague(),
      this.fetchListDiseaseCasual()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListDiseaseCasual: 'diseaseCasual/fetchListDiseaseCasual',
      fetchListDiseaseDamageVariants: 'diseaseDamageVariants/fetchListDiseaseDamageVariants',
      fetchListDisease: 'disease/fetchListDisease',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListPlague: 'plague/fetchListPlague',
      createDisease: 'disease/createDisease',
      editDisease: 'disease/editDisease',
      deleteDisease: 'disease/deleteDisease',
      deleteImage: 'disease/deleteImage',
      reset: 'disease/reset'
    }),
    ...mapMutations({
      addOrEdit: 'disease/addOrEdit',
      cancel: 'disease/cancel',
      casualListDialog: 'diseaseCasual/casualListDialog',
      variantListDialog: 'diseaseDamageVariants/variantListDialog',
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
      this.deleteDisease(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.diseaseList, ['name'], 'disease')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createDisease(this.itemSelected) :
            this.editDisease(this.itemSelected);
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    },
    variantDamage(item) {
      this.itemSelected = item;
      this.fetchListDiseaseDamageVariants(item.diseaseExposureVariantsList);
      this.variantListDialog();
    }
  },
  computed: {
    ...mapGetters({
      diseaseList: 'disease/diseaseList',
      lengthRules: 'general/lengthRules',
      headers: 'disease/headers',
      addButton: 'disease/addButton',
      penetrationPathWayList: 'disease/penetrationPathWayList',
      disseminationPenetrationPathWayList: 'disease/disseminationPenetrationPathWayList',
      disseminationPathwayList: 'disease/disseminationPathwayList',
      diseaseType: 'disease/diseaseType',
    }),
    ...mapState({
      editOrAddState: (state) => state.disease.editOrAdd,
      itemSelectedState: (state) => state.disease.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('disease/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('disease/SET_ITEM_SELECTED', {data});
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
