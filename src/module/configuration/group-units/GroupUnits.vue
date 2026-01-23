<template>
  <v-container fluid>
    <v-row dense>
      <v-col v-if="editOrAdd" :cols="12" class="mb-2">
        <v-card class="mx-auto">
          <v-app-bar color="grey darken-3" dark>
            <v-spacer/>
            <v-btn class="mr-2" color="error" small @click="cancel">
              {{ $t('groupUnits.dialog.cancel') }}
              <v-icon dark right>mdi-cancel</v-icon>
            </v-btn>
            <v-btn :disabled="!valid" color="success" small @click="save">{{ formTitle }}
              <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
            </v-btn>
          </v-app-bar>
          <v-list-item three-line>
            <v-list-item-content>
              <div>{{ formTitle }}</div>
              <p class="text-h4 text--primary">
                {{ $t('groupUnits.table.title') }}
              </p>
              <v-form ref="form" v-model="valid">
                <v-row justify="space-between">
                  <v-col cols="12" md="6">
                    <v-text-field
                        v-model="groupUnitModel.name"
                        :counter="max"
                        :label="$t('groupUnits.table.name')"
                        :rules="lengthRules(max)"
                        class="mb-4 required"
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-list-item-content>
          </v-list-item>
        </v-card>
      </v-col>
      <v-col :cols="12">
        <v-card class="mx-auto">
          <v-app-bar color="grey darken-3" dark>
            <v-spacer/>
            <v-btn v-if="!editOrAdd" icon @click="addOrEdit">
              <v-icon>mdi-plus</v-icon>
            </v-btn>
          </v-app-bar>
          <v-list-item three-line>
            <v-list-item-content>
              <div> {{ $t('groupUnits.table.list') }}</div>
              <p class="text-h4 text--primary">
                {{ $t('groupUnits.table.title') }}
              </p>
              <v-data-table
                  :headers="headers"
                  :items="allGroupUnits"
                  :items-per-page="15"
                  class="elevation-1"
              >
                <template v-slot:item.action="{ item }">
                  <v-icon v-if="!editOrAdd" class="mr-2" small @click="editItem(item)">
                    mdi-pencil
                  </v-icon>
                  <v-icon small @click="deleteItemDialog(item)">
                    mdi-delete
                  </v-icon>
                </template>
              </v-data-table>
            </v-list-item-content>
          </v-list-item>
        </v-card>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-dialog v-model="showDialog" max-width="450px" persistent scrollable>
        <v-card>
          <v-card-title class="text-h5">{{ $t('groupUnits.dialog.title') }}</v-card-title>
          <v-card-text>{{ $t('groupUnits.dialog.message') }}</v-card-text>
          <v-card-actions>
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="showDialog = false">
              {{ $t('groupUnits.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItem">
              {{ $t('groupUnits.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';
import N_GroupUnitsService from '../../../services/N_GroupUnitsService';
import i18n from '@/plugins/i18n';

export default {
  name: 'GroupUnits',
  data() {
    return {
      // dialog
      showDialog: false,

      valid: false,
      firstAdd: false,
      editOrAdd: false,
      max: 80,
      groupUnitModel: {
        name: ''
      },
      editedIndex: -1,
      editedItem: {
        name: '',
      },
      deletingItem: {},
    };
  },
  async created() {
    try {
      this.showLoading();
      await this.loadDependencies();
    } finally {
      this.hideLoading();
    }
  },
  computed: {
    ...mapGetters({
      allGroupUnits: 'groupunits/allGroupUnits',
      headers: 'groupunits/headers',
      lengthRules: 'general/lengthRules',
    }),
    formTitle() {
      return this.editedIndex === -1 ? i18n.t('groupUnits.table.create') : i18n.t('groupUnits.table.edit');
    }
  },

  watch: {
    match: 'validateField',
    max: 'validateField',
    name: 'validateField'
  },

  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchAllGroupUnits: 'groupunits/fetchAllGroupUnits'
    }),
    loadDependencies() {
      const promises = [];
      // add here a list of promises
      promises.push(this.fetchAllGroupUnits());

      return Promise.all(promises);
    },
    validateField() {
      this.$refs.form.validate();
    },
    addOrEdit() {
      this.editOrAdd = !this.editOrAdd;
    },
    reset() {
      this.$refs.form.reset();
      this.editedIndex = -1;
    },
    cancel() {
      this.reset();
      this.addOrEdit();
      this.firstAdd = false;
    },
    save() {
      this.loading = true;
      let group = null;
      let edit = false;
      let error = false;

      if (this.editedIndex !== -1) {
        group = this.editedItem;
        edit = true;
      } else {
        this.firstAdd = true;
        group = this.groupUnitModel;
        edit = false;
      }
      N_GroupUnitsService.save(group, edit)
          .then((resp) => {
            this.$toast.success(this.$t('groupUnits.notification.groupUnitSaved'), {
              queueable: true
            });
          })
          .catch((err) => {
            this.$toast.error(this.$t('groupUnits.notification.groupUnitError'));
            error = true;
          }).finally(() => {
        if (this.editedIndex !== -1) {
          this.addOrEdit();
        }
        if (!error) {
          this.reset();
          this.editedIndex = -1;
          this.loadDependencies();
        }
        this.loading = false;
      });
    },
    editItem(item) {
      if (this.editedIndex === -1) {
        this.addOrEdit();
      }
      this.editedIndex = item.id;
      this.editedItem = this.groupUnitModel = Object.assign({}, item);
    },

    deleteItem() {
      this.loading = true;
      this.dialogClose();
      N_GroupUnitsService.delete(this.deletingItem.id)
          .then((resp) => {
            this.$toast.success(this.$t('groupUnits.notification.groupUnitDeleted'), {
              queueable: true
            });
          })
          .catch((err) => {
            this.$toast.error(this.$t('groupUnits.notification.groupUnitRemoveError'));
          }).finally(() => {
        this.loadDependencies();
        this.loading = false;
      });
    },
    deleteItemDialog(item) {
      this.deletingItem = item;
      this.showDialog = true;
    },
    dialogClose() {
      this.showDialog = false;
    },
  },
};
</script>

<style scoped>

</style>
