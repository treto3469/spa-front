<template>
  <v-container class="pa-0" fluid>
    <!--dialog-->
    <v-row justify="center">
      <v-dialog v-model="damageList" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-view-list</v-icon>
            <span class="mr-10">
              {{ $t('plagueDamage.table.list', {title: $t('plagueDamage.table.title')}) }}:
              <span style="color: blue;">"{{ plagueItem.name }}"</span>
            </span>
          </v-card-title>
          <v-divider/>
          <v-card-title small>
            <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
              {{ $t('plagueDamage.table.new', {name: $t('plagueDamage.table.title')}) }}
            </v-btn>
            <v-spacer/>
            <v-text-field
                v-model="search" :hide-details="true" :label="$t('plagueDamage.table.search')"
                class="search" clearable dense
                outlined prepend-inner-icon="mdi-magnify" rounded single-line
            />
          </v-card-title>
          <v-divider/>
          <!--table-->
          <v-data-table
              :headers="headers"
              :items="plagueDamageList"
              :items-per-page="5"
              :search="search"
          >
            <template v-slot:item.damageLocation="{ item }">
              {{ $t('plagueDamage.select.' + item.damageLocation) }}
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
                      {{ $t('plagueDamage.table.edit', {name: ''}) }}
                    </v-list-item-title>
                  </v-list-item>
                  <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                    <v-list-item-title class="text-capitalize">
                      <v-icon left small>mdi-delete</v-icon>
                      {{ $t('plagueDamage.table.delete') }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </v-data-table>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="damageListDialog">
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
                addButton ? $t('plagueDamage.table.new', {name: $t('plagueDamage.table.title')}) :
                    $t('plagueDamage.table.edit', {name: $t('plagueDamage.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.title" :counter="100"
                      :label="$t('plagueDamage.fields.title')" :rules="lengthRules(100)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-select
                      v-model="itemSelected.damageLocation" :items="select"
                      :label="$t('plagueDamage.fields.damageLocation')" :rules="requireRules" class="required" dense
                      item-text="text" item-value="value" outlined
                      placeholder=" " required
                  />
                </v-col>
                <v-col cols="12">
                  <v-textarea
                      v-model="itemSelected.description"
                      :label="$t('plagueDamage.fields.description')" :rows="3"
                      dense outlined placeholder=" "
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('plagueDamage.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('plagueDamage.dialog.save') }}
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
            {{ $t('plagueDamage.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('plagueDamage.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('plagueDamage.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('plagueDamage.dialog.accept') }}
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
  name: 'plague-damage',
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
      fetchListPlagueDamage: 'plagueDamage/fetchListPlagueDamage',
      createPlagueDamage: 'plagueDamage/createPlagueDamage',
      editPlagueDamage: 'plagueDamage/editPlagueDamage',
      deletePlagueDamage: 'plagueDamage/deletePlagueDamage',
      reset: 'plagueDamage/reset'
    }),
    ...mapMutations({
      addOrEdit: 'plagueDamage/addOrEdit',
      cancel: 'plagueDamage/cancel',
      damageListDialog: 'plagueDamage/damageListDialog'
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
      this.deletePlagueDamage(this.item.id);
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
      if (!this.repeatedElement(this.itemSelected, this.plagueDamageList, ['title'], 'plagueDamage')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createPlagueDamage() :
            this.editPlagueDamage();
        setTimeout(() => this.$refs.form.resetValidation(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      plagueItem: 'plague/itemSelected',
      addButton: 'plagueDamage/addButton',
      damageList: 'plagueDamage/damageList',
      plagueDamageList: 'plagueDamage/plagueDamageList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      headers: 'plagueDamage/headers',
      select: 'plagueDamage/select'
    }),
    ...mapState({
      editOrAddState: (state) => state.plagueDamage.editOrAdd,
      itemSelectedState: (state) => state.plagueDamage.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('plagueDamage/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('plagueDamage/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
