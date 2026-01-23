<template>
  <v-container class="pa-0" fluid>
    <!--dialog-->
    <v-row justify="center">
      <v-dialog v-model="variantList" max-width="1000px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('diseaseDamageVariants.table.list', {title: $t('diseaseDamageVariants.table.title')}) }}:
              <span style="color: blue;">"{{ diseaseItem.name }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-card-title small>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('diseaseDamageVariants.table.new', {name: $t('diseaseDamageVariants.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('diseaseDamageVariants.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <!--table-->
          <v-data-table
              :headers="headers"
              :items="diseaseDamageVariantsList"
              :items-per-page="5"
              :search="search"
          >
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
                      {{ $t('diseaseDamageVariants.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('diseaseDamageVariants.table.delete') }}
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
                addButton ? $t('diseaseDamageVariants.table.new', {name: $t('diseaseDamageVariants.table.title')}) :
                    $t('diseaseDamageVariants.table.edit', {name: $t('diseaseDamageVariants.table.title')})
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
                      :label="$t('diseaseDamageVariants.fields.crop')" :rules="selectRule" class="required"
                      dense item-text="cropName" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="itemSelected.varietyList"
                      :items="itemSelected.crop ? itemSelected.crop.varietyList: []"
                      :label="$t('diseaseDamageVariants.fields.variety')" :rules="requireRules" class="required"
                      dense item-text="name" item-value="id" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="itemSelected.cropStage"
                      :items="itemSelected.varietyList ? itemSelected.varietyList.phenologicalStateList: []"
                      :label="$t('diseaseDamageVariants.fields.cropStage')" :rules="requireRules" class="required"
                      item-text="phenologicalState.name" item-value="phenologicalState"
                      outlined dense placeholder=" "
                  />
                  <v-file-input
                      v-model="itemSelected.file" :label="$t('disease.fields.image')"
                      accept="image/*" counter
                      dense multiple outlined placeholder=" " show-size
                  />
                  <v-carousel v-if="itemSelected.images.length > 0" height="300">
                    <v-carousel-item
                        v-for="(item,i) in itemSelected.images"
                        :key="i"
                        :lazy-src="`${server}/api/attachments/Disease/${item.imageType}/${item.image}`"
                        :src="`${server}/api/attachments/Disease/${item.imageType}/${item.image}`"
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
                      v-model="itemSelected.causalAgent" :items="diseaseCasualList"
                      :label="$t('diseaseDamageVariants.fields.causalAgent')"
                      :rules="selectRule" class="required" dense
                      item-text="name" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="itemSelected.damageLocation" :items="damageLocation"
                      :label="$t('diseaseDamageVariants.fields.damageLocation')"
                      :rules="requireRules" class="required"
                      dense item-text="text"
                      item-value="value"
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="selectedPlague" :items="plagueList"
                      :label="$t('diseaseDamageVariants.fields.selectedPlagueVariant')"
                      dense item-text="name" outlined placeholder=" "
                      return-object
                  />
                  <v-select
                      v-model="selectedPlagueVariant" :disabled="selectedPlague === ''"
                      :items="plagueVariant"
                      :label="$t('diseaseDamageVariants.fields.plagueDamageVariantsList')" append-outer-icon="mdi-plus"
                      dense item-text="nameLong"
                      outlined placeholder=" " return-object
                      @click:append-outer="addPlague"
                  />
                  <v-data-table
                      v-if="itemSelected.plagueDamageVariantsList.length !== 0"
                      :headers="headersPlague"
                      :hide-default-header="true"
                      :items="itemSelected.plagueDamageVariantsList"
                      :items-per-page="5"
                  >
                    <template v-slot:item.name="{ item }">
                      {{
                        item.crop.cropName +
                        ' --> ' + item.cropStage.name +
                        ' --> ' + $t('plagueDamageVariants.select.' + item.mouthPiece) +
                        '( ' + $t('plagueDamage.select.' + item.plagueDamage.damageLocation) + ' )'
                      }}
                    </template>
                    <template v-slot:item.action="{ item }">
                      <v-icon small @click="deletePlague(item)"> mdi-delete</v-icon>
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
              {{ $t('diseaseDamageVariants.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('diseaseDamageVariants.dialog.save') }}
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
            {{ $t('diseaseDamageVariants.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('diseaseDamageVariants.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('diseaseDamageVariants.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('diseaseDamageVariants.dialog.accept') }}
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
  name: 'disease-damage-variants',
  created() {
    this.reset();
  },
  data() {
    return {
      item: '',
      search: '',
      view: false,
      valid: false,
      dialog: false,
      oldStateItem: {},
      selectedPlague: '',
      selectedPlagueVariant: {},
      headersPlague: [
        {text: '', align: 'left', sortable: false, value: 'name'},
        {text: '', align: 'left', sortable: false, value: 'action'},
      ],
      server: process.env.VUE_APP_BACK_API,
      hasWriter: this.$route.meta.hasWriter,
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      createDiseaseDamageVariants: 'diseaseDamageVariants/createDiseaseDamageVariants',
      editDiseaseDamageVariants: 'diseaseDamageVariants/editDiseaseDamageVariants',
      deleteDiseaseDamageVariants: 'diseaseDamageVariants/deleteDiseaseDamageVariants',
      deleteImage: 'diseaseDamageVariants/deleteImage',
      reset: 'diseaseDamageVariants/reset',
      addPlagueToList: 'diseaseDamageVariants/addPlagueToList',
      removePlagueToList: 'diseaseDamageVariants/removePlagueToList',
    }),
    ...mapMutations({
      addOrEdit: 'diseaseDamageVariants/addOrEdit',
      cancel: 'diseaseDamageVariants/cancel',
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
      this.deleteDiseaseDamageVariants(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.itemSelected.disease = {
        id: this.diseaseItem.id,
        name: this.diseaseItem.name,
        description: this.diseaseItem.description,
        scientificName: this.diseaseItem.scientificName
      };
      this.showLoading();
      this.itemSelected.id === '' || this.itemSelected.id === undefined ?
          this.createDiseaseDamageVariants() :
          this.editDiseaseDamageVariants();
      this.$refs.form.resetValidation();
    },
    addPlague() {
      const id = this.selectedPlagueVariant.id;
      if (this.itemSelected.id !== '' &&
          this.itemSelected.plagueDamageVariantsList.filter((o) => o.id === id).length === 0
      ) {
        this.addPlagueToList({
          diseaseExposureVariantsId: this.itemSelected.id,
          plagueDamageVariantId: id
        }).then(() => {
          this.selectedPlague = '';
        });
      } else if (this.itemSelected.id === '' && id !== undefined &&
          this.itemSelected.plagueDamageVariantsList.filter((o) => o.id === id).length === 0) {
        this.itemSelected.plagueDamageVariantsList.push(this.selectedPlagueVariant);
        this.selectedPlague = '';
      }
    },
    deletePlague(item) {
      if (this.itemSelected.id !== '' &&
          this.itemSelected.plagueDamageVariantsList.filter((o) => o.id === item.id).length !== 0
      ) {
        this.removePlagueToList({
          diseaseExposureVariantsId: this.itemSelected.id,
          plagueDamageVariantId: item.id
        });
      } else if (this.itemSelected.id === '' &&
          this.itemSelected.plagueDamageVariantsList.filter((o) => o.id === item.id).length !== 0) {
        this.itemSelected.plagueDamageVariantsList =
            this.itemSelected.plagueDamageVariantsList.filter((o) => o.id !== item.id);
      }
    }
  },
  computed: {
    ...mapGetters({
      diseaseCasualList: 'diseaseCasual/diseaseCasualList',
      diseaseItem: 'disease/itemSelected',
      cropsList: 'crops/cropsList',
      plagueList: 'plague/plagueList',
      diseaseDamageVariantsList: 'diseaseDamageVariants/diseaseDamageVariantsList',
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      headers: 'diseaseDamageVariants/headers',
      damageLocation: 'diseaseDamageVariants/damageLocation',
      addButton: 'diseaseDamageVariants/addButton',
      variantList: 'diseaseDamageVariants/variantList',
    }),
    ...mapState({
      editOrAddState: (state) => state.diseaseDamageVariants.editOrAdd,
      itemSelectedState: (state) => state.diseaseDamageVariants.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('diseaseDamageVariants/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('diseaseDamageVariants/SET_ITEM_SELECTED', {data});
      }
    },
    plagueVariant() {
      return this.selectedPlague !== '' ?
          this.selectedPlague.plagueDamageVariantsList.map((e) => {
            return {
              ...e,
              nameLong: `${e.crop.cropName}
                        --> ${e.cropStage.name}
                        --> ${this.$i18n.t('plagueDamageVariants.select.' + e.mouthPiece)}
                        (${this.$i18n.t('plagueDamage.select.' + e.plagueDamage.damageLocation)})`
            };
          }) : [];
    }
  }
};
</script>
