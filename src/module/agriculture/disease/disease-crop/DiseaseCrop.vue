<template>
  <v-card class="mx-auto">
    <v-app-bar color="grey darken-3" dark>
      <v-spacer/>
      <v-btn v-if="(!editOrAdd && hasWriter && !viewDisease)" icon @click="addOrEdit">
        <v-icon>mdi-plus</v-icon>
      </v-btn>
      <v-btn v-if="(editOrAdd && !view)" class="mr-2" color="error" small @click="cancel(oldStateItem)">
        {{ $t('diseaseCrop.dialog.cancel') }}
        <v-icon dark right>mdi-cancel</v-icon>
      </v-btn>
      <v-btn v-if="(editOrAdd && !view)" :disabled="!valid" color="success" small @click="save">{{ formTitle }}
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
      <v-btn v-if="view" class="mr-2" color="error" small @click="closeView">
        {{ $t('general.dialog.close') }}
        <v-icon dark right>mdi-close</v-icon>
      </v-btn>
    </v-app-bar>
    <v-container>
      <p class="text-h4 text--primary">{{ $t('diseaseCrop.table.title') }}</p>
      <v-form v-if="editOrAdd" ref="form" v-model="valid">
        <v-row justify="space-around">
          <v-col cols="12" md="6">
            <v-text-field
                v-model="itemSelected.name"
                :counter="100"
                :label="$t('diseaseCrop.fields.name')"
                :readonly="view" :rules="lengthRules(100)"
                class="required" required
            />
            <v-text-field
                v-model="itemSelected.startDay"
                :label="$t('diseaseCrop.fields.startDay')"
                :readonly="view" :rules="dynamicRules(['required','thanZero','integer'])"
                class="required" required
                type="number"
            />
            <v-checkbox
                v-model="itemSelected.holidaysManagement" :label="$t('diseaseCrop.fields.holidaysManagement')"
                :readonly="view"/>
          </v-col>
          <v-col cols="12" md="6">
            <v-select
                v-model="itemSelected.priority" :items="taskPriority"
                :label="$t('diseaseCrop.fields.priority')"
                :readonly="view"
                :rules="requireRules"
                class="required"
                item-text="text"
                item-value="value" required
            >
            </v-select>
            <v-text-field
                v-model="itemSelected.endDay"
                :label="$t('diseaseCrop.fields.endDay')"
                :readonly="view" :rules="dynamicRules(['required','thanZero','integer'])"
                class="required"
                required type="number"
            />
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="space-around">
        <v-col cols="12" md="12">
          <v-data-table
              :headers="headers"
              :items="diseaseCropList"
          >
            <template v-slot:item.holidaysManagement="{ item }">
              <v-icon v-if="item.holidaysManagement" class="ml-6" color="green darken-1">
                mdi-checkbox-marked-circle
              </v-icon>
              <v-icon v-if="!item.holidaysManagement" class="ml-6" color="red darken-1">
                mdi-close-circle
              </v-icon>
            </template>
            <template v-slot:item.priority="{ item }">
              {{ $t(`diseaseCrop.select.` + item.priority) }}
            </template>
            <template v-slot:item.action="{ item }">
              <v-icon :disabled="(item.id === itemSelected.id)" class="mr-2"
                      small @click="viewItem(item)"> mdi-eye
              </v-icon>
              <v-icon v-if="(hasWriter && !viewDisease)" :disabled="(item.id === itemSelected.id)" class="mr-2"
                      small @click="editItem(item)">
                mdi-pencil
              </v-icon>
              <v-icon v-if="(hasWriter && !viewDisease)" :disabled="(item.id === itemSelected.id)"
                      small @click="deleteItem(item)">
                mdi-delete
              </v-icon>
            </template>
          </v-data-table>
        </v-col>
      </v-row>
    </v-container>
  </v-card>
</template>

<script>
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'disease-crop',
  mixins: [repeatedElement],
  props: ['hasWriter', 'viewDisease'],
  created() {
    this.reset();
    this.fetchListDiseaseCrop(this.diseaseItem.agricultureTaskList);
  },
  data: () => {
    return {
      valid: false,
      dialog: false,
      oldStateItem: {},
      server: process.env.VUE_APP_BACK_API,
      view: false
    };
  },
  methods: {
    ...mapActions({
      fetchListDiseaseCrop: 'diseaseCrop/fetchListDiseaseCrop',
      createDiseaseCrop: 'diseaseCrop/createDiseaseCrop',
      editDiseaseCrop: 'diseaseCrop/editDiseaseCrop',
      deleteDiseaseCrop: 'diseaseCrop/deleteDiseaseCrop',
      reset: 'diseaseCrop/reset'
    }),
    ...mapMutations({
      addOrEdit: 'diseaseCrop/addOrEdit',
      cancel: 'diseaseCrop/cancel',
    }),
    editItem(item) {
      if (this.view) {
        this.cancel(this.oldStateItem);
        this.view = false;
      }
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    viewItem(item) {
      if (!this.view) {
        this.cancel(this.oldStateItem);
      }
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.view = true;
    },
    closeView() {
      this.cancel({});
      this.view = false;
    },
    deleteItem(item) {
      this.deleteDiseaseCrop(item.id);
    },
    save() {
      if (Number.parseInt(this.itemSelected.startDay) > Number.parseInt(this.itemSelected.endDay)) {
        this.$toast.error(this.$t('diseaseCrop.notification.dayError'));
        return;
      }
      if (!this.repeatedElement(this.itemSelected, this.diseaseCropList, ['name'], 'diseaseCrop')) {
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createDiseaseCrop(this.itemSelected) :
            this.editDiseaseCrop(this.itemSelected);
      }
    }
  },
  computed: {
    ...mapGetters({
      diseaseItem: 'disease/itemSelected',
      diseaseCropList: 'diseaseCrop/diseaseCropList',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      dynamicRules: 'general/dynamicRules',
      headers: 'diseaseCrop/headers',
      taskPriority: 'diseaseCrop/taskPriority',
      formTitle: 'diseaseCrop/formTitle'
    }),
    ...mapState({
      editOrAddState: (state) => state.diseaseCrop.editOrAdd,
      itemSelectedState: (state) => state.diseaseCrop.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('diseaseCrop/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('diseaseCrop/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>
