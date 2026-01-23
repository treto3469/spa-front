<template>
  <v-container class="pa-0" fluid>
    <!--dialog-->
    <v-row justify="center">
      <v-dialog v-model="variantList" max-width="1000px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('plagueDamageVariants.table.list', {title: $t('plagueDamageVariants.table.title')}) }}:
              <span style="color: blue;">"{{ plagueItem.name }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-card-title small>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('plagueDamageVariants.table.new', {name: $t('plagueDamageVariants.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('plagueDamageVariants.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <!--table-->
          <v-data-table
              :headers="headers"
              :items="plagueDamageVariantsList"
              :items-per-page="5"
              :search="search"
          >
            <template v-slot:item.mouthPiece="{ item }">
              {{ $t(`plagueDamageVariants.select.` + item.mouthPiece) }}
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
                      { $t('plagueDamageVariants.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('plagueDamageVariants.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="variantListDialog">
              {{ $t('general.dialog.close') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="900px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButton ? $t('plagueDamageVariants.table.new', {name: $t('plagueDamageVariants.table.title')}) :
                    $t('plagueDamageVariants.table.edit', {name: $t('plagueDamageVariants.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.crop"
                      :hint="`${itemSelected.crop.cropName}, ${itemSelected.crop.scientificName}`" :items="cropsList"
                      :label="$t('plagueDamageVariants.fields.crop')" :rules="selectRule" class="required"
                      dense item-text="cropName" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="itemSelected.varietyList"
                      :items="itemSelected.crop ? itemSelected.crop.varietyList: []"
                      :label="$t('plagueDamageVariants.fields.variety')" :rules="requireRules"
                      class="required" dense item-text="name"
                      item-value="id"
                      outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="itemSelected.cropStage"
                      :items="itemSelected.varietyList ? itemSelected.varietyList.phenologicalStateList: []"
                      :label="$t('plagueDamageVariants.fields.cropStage')" :rules="requireRules"
                      class="required" dense item-text="phenologicalState.name"
                      item-value="phenologicalState"
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.mouthPiece" :items="mouthPiece"
                      :label="$t('plagueDamageVariants.fields.mouthPiece')"
                      :rules="requireRules" class="required" dense
                      item-text="text"
                      item-value="value" outlined placeholder=" "
                  />
                  <v-file-input
                      v-model="itemSelected.file"
                      :label="$t('plagueDamageVariants.fields.image')" accept="image/*" counter
                      dense multiple outlined placeholder=" " show-size
                  />
                  <v-carousel v-if="itemSelected.images.length > 0" height="300">
                    <v-carousel-item
                        v-for="(item,i) in itemSelected.images"
                        :key="i"
                        :lazy-src="`${server}/api/attachments/Plague/${item.imageType}/${item.image}`"
                        :src="`${server}/api/attachments/Plague/${item.imageType}/${item.image}`"
                        class="grey lighten-2" contain
                        reverse-transition="fade-transition" transition="fade-transition"
                    >
                      <v-btn class="mx-2" color="danger" fab rounded @click="deleteImage(item)">
                        <v-icon dark>mdi-delete</v-icon>
                      </v-btn>
                    </v-carousel-item>
                  </v-carousel>
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.plagueStatus"
                      :items="plagueStatusList"
                      :label="$t('plagueDamageVariants.fields.plagueStatus')" :rules="selectRule" class="required"
                      dense item-text="name"
                      outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="itemSelected.plagueDamage"
                      :items="plagueDamageList"
                      :label="$t('plagueDamageVariants.fields.plagueDamage')" :rules="selectRule" class="required"
                      dense item-text="title"
                      outlined placeholder=" " return-object
                  />
                  <v-select
                      v-model="selectedDisease"
                      :items="diseaseList"
                      :label="$t('plagueDamageVariants.fields.selectedDisease')" dense
                      item-text="name" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="selectedDiseaseVariant" :disabled="selectedDisease === ''"
                      :items="diseaseVariant"
                      :label="$t('plagueDamageVariants.fields.selectedDiseaseVariant')" append-outer-icon="mdi-plus"
                      dense item-text="nameLong"
                      outlined
                      placeholder=" " return-object @click:append-outer="addDisease"
                  />
                  <v-data-table
                      v-if="itemSelected.diseaseExposureVariantsList.length !== 0"
                      :headers="headersDisease"
                      :hide-default-header="true"
                      :items="itemSelected.diseaseExposureVariantsList"
                      :items-per-page="5"
                  >
                    <template v-slot:item.name="{ item }">
                      {{
                        item.crop.cropName +
                        ' --> ' + item.cropStage.name +
                        ' --> ' + $t('diseaseDamageVariants.select.' + item.damageLocation)
                      }}
                    </template>
                    <template v-slot:item.action="{ item }">
                      <v-icon small @click="deletePlague(item)">mdi-delete</v-icon>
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
              {{ $t('plagueDamageVariants.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('plagueDamageVariants.dialog.save') }}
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
            {{ $t('plagueDamageVariants.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('plagueDamageVariants.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('plagueDamageVariants.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('plagueDamageVariants.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>

import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'plague-damage-variants',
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
      selectedDisease: '',
      selectedDiseaseVariant: {},
      headersDisease: [
        {text: '', align: 'left', sortable: false, value: 'name'},
        {text: '', align: 'left', sortable: false, value: 'action'},
      ],
      server: process.env.VUE_APP_BACK_API,
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      createPlagueDamageVariants: 'plagueDamageVariants/createPlagueDamageVariants',
      editPlagueDamageVariants: 'plagueDamageVariants/editPlagueDamageVariants',
      deletePlagueDamageVariants: 'plagueDamageVariants/deletePlagueDamageVariants',
      deleteImage: 'plagueDamageVariants/deleteImage',
      reset: 'plagueDamageVariants/reset',
      addDiseaseToList: 'plagueDamageVariants/addDiseaseToList',
      removeDiseaseToList: 'plagueDamageVariants/removeDiseaseToList',
    }),
    ...mapMutations({
      addOrEdit: 'plagueDamageVariants/addOrEdit',
      cancel: 'plagueDamageVariants/cancel',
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
      this.deletePlagueDamageVariants(this.item.id);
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
      this.showLoading();
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createPlagueDamageVariants() :
          this.editPlagueDamageVariants();
      this.$refs.form.resetValidation();
    },
    addDisease() {
      const id = this.selectedDiseaseVariant.id;
      if (this.itemSelected.id !== '' &&
          this.itemSelected.diseaseExposureVariantsList.filter((o) => o.id === id).length === 0
      ) {
        this.addDiseaseToList({
          diseaseExposureVariantsId: id,
          plagueDamageVariantId: this.itemSelected.id
        }).then(() => {
          this.selectedDisease = '';
        });
      } else if (this.itemSelected.id === '' && id !== undefined &&
          this.itemSelected.diseaseExposureVariantsList.filter((o) => o.id === id).length === 0) {
        this.itemSelected.diseaseExposureVariantsList.push(this.selectedDiseaseVariant);
        this.selectedDisease = '';
      }
    },
    deletePlague(item) {
      if (this.itemSelected.id !== '' &&
          this.itemSelected.diseaseExposureVariantsList.filter((o) => o.id === item.id).length !== 0
      ) {
        this.removeDiseaseToList({
          diseaseExposureVariantsId: item.id,
          plagueDamageVariantId: this.itemSelected.id
        });
      } else if (this.itemSelected.id === '' &&
          this.itemSelected.diseaseExposureVariantsList.filter((o) => o.id === item.id).length !== 0) {
        this.itemSelected.diseaseExposureVariantsList =
            this.itemSelected.diseaseExposureVariantsList.filter((o) => o.id !== item.id);
      }
    }
  },
  computed: {
    ...mapGetters({
      plagueItem: 'plague/itemSelected',
      cropsList: 'crops/cropsList',
      variantList: 'plagueDamageVariants/variantList',
      addButton: 'plagueDamageVariants/addButton',
      plagueDamageVariantsList: 'plagueDamageVariants/plagueDamageVariantsList',
      plagueStatusList: 'plagueStatus/plagueStatusList',
      plagueDamageList: 'plagueDamage/plagueDamageList',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      headers: 'plagueDamageVariants/headers',
      mouthPiece: 'plagueDamageVariants/mouthPiece',
      diseaseList: 'disease/diseaseList'
    }),
    ...mapState({
      editOrAddState: (state) => state.plagueDamageVariants.editOrAdd,
      itemSelectedState: (state) => state.plagueDamageVariants.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('plagueDamageVariants/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('plagueDamageVariants/SET_ITEM_SELECTED', {data});
      }
    },
    diseaseVariant() {
      return this.selectedDisease !== '' ?
          this.selectedDisease.diseaseExposureVariantsList.map((e) => {
            return {
              ...e,
              nameLong: `${e.crop.cropName}
                        -->  ${e.cropStage.name}
                        --> ${this.$i18n.t('diseaseDamageVariants.select.' + e.damageLocation)}`
            };
          }) : [];
    }
  }
};
</script>
