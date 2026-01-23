<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('user.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('user.table.search')" class="search" clearable dense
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
        <span class="mr-10"> {{ $t('user.table.list', {title: $t('user.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('user.table.new', {name: $t('user.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="userList"
          :items-per-page="15"
          :search="search"
          class="elevation-1"
      >
        <template v-slot:item.enabled="{ item }">
          <v-icon v-if="item.enabled" class="ml-6" color="green darken-1">
            mdi-checkbox-marked-circle
          </v-icon>
          <v-icon v-if="!item.enabled" class="ml-6" color="red darken-1">
            mdi-close-circle
          </v-icon>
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
              <v-list-item @click="viewItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-eye</v-icon>
                  {{ $t('user.table.view', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('user.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('user.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog form-->
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="650px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="(!addButton && !view)" class="mr-2">mdi-pencil-box</v-icon>
            <v-icon v-if="view" class="mr-2">mdi-eye</v-icon>
            <span class="mr-10">
                            {{
                addButton ? $t('user.table.new', {name: $t('user.table.title')}) :
                    !view ? $t('user.table.edit', {name: $t('user.table.title')}) :
                        $t('user.table.view', {name: $t('user.table.title')})
              }}
                        </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid" :readonly="view">
              <v-row justify="space-around">
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.firstName"
                      :label="$t('user.fields.firstName')" :rules="lengthRules(100)"
                      class="required" dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-model="itemSelected.lastName"
                      :label="$t('user.fields.lastName')"
                      dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-if="addButton" v-model="itemSelected.username"
                      :label="$t('user.fields.username')" :rules="lengthRules(100)" class="required"
                      dense outlined
                  />
                  <v-text-field v-if="addButton"
                                v-model="itemSelected.password"
                                :append-icon="show ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                                :label="$t('user.fields.password')" :rules="lengthRules(100)"
                                :type="show ? 'text' : 'password'" class="required" dense
                                outlined @click:append="show = !show"
                  />
                  <v-text-field
                      v-model="itemSelected.mobileNo"
                      :label="$t('user.fields.mobileNo')"
                      dense
                      outlined placeholder=" "
                  />
                  <v-select
                      v-model="itemSelected.language" :items="language"
                      :label="$t('user.fields.language')"
                      dense item-text="text"
                      item-value="value"
                      outlined placeholder=" "
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.middleName"
                      :label="$t('user.fields.middleName')"
                      dense
                      outlined placeholder=" "
                  />
                  <v-text-field
                      v-if="view"
                      :label="$t('user.fields.birthDate')"
                      :value="itemSelected.birthDate | formatDate('YYYY-MM-DD')" dense outlined placeholder=" " readonly
                  />
                  <v-menu
                      v-if="!view"
                      ref="menu1" :close-on-content-click="false"
                      max-width="290px"
                      min-width="290px" offset-y transition="scale-transition">
                    <template v-slot:activator="{ on }">
                      <v-text-field
                          v-on="on"
                          :label="$t('user.fields.birthDate')"
                          :value="itemSelected.birthDate | formatDate('YYYY-MM-DD')" dense outlined placeholder=" "
                          readonly
                      />
                    </template>
                    <v-date-picker v-model="itemSelected.birthDate" :max="maxDays"
                                   no-title @input="menu1 = false"
                    />
                  </v-menu>
                  <v-text-field
                      v-model="itemSelected.email" :label="$t('user.fields.email')"
                      :rules="emailRules" class="required" dense
                      outlined placeholder=" "
                      required type="email"
                  />
                  <v-text-field
                      v-model="itemSelected.phone"
                      v-mask="'(##) #### #####'" :label="$t('user.fields.phone')"
                      dense
                      outlined placeholder="(99) 9999 99999"
                  />
                  <v-select
                      v-model="itemSelected.roles" :items="roleList"
                      :label="$t('user.fields.roles')" dense
                      item-text="name" multiple outlined placeholder=" " return-object
                  />
                  <v-checkbox
                      v-model="itemSelected.enabled"
                      :label="$t('user.fields.enabled')"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t(view ? 'general.dialog.close' : 'user.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('user.dialog.save') }}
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
            {{ $t('user.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('user.dialog.message') }}</v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('user.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('user.dialog.accept') }}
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
  name: 'User',
  mixins: [repeatedElement],
  components: {Breadcrumbs},
  data() {
    return {
      item: '',
      search: '',
      view: false,
      show: false,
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
      this.fetchListUser(),
      this.fetchListRole()
    ]).then(() => this.hideLoading());
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListRole: 'role/fetchListRole',
      fetchListUser: 'user/fetchListUser',
      createUser: 'user/createUser',
      editUser: 'user/editUser',
      deleteUser: 'user/deleteUser',
      reset: 'user/reset'
    }),
    ...mapMutations({
      addOrEdit: 'user/addOrEdit',
      cancel: 'user/cancel',
    }),
    editItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
    },
    viewItem(item) {
      this.editOrAdd = true;
      this.itemSelected = item;
      this.oldStateItem = Object.assign({}, item);
      this.view = true;
    },
    closeView() {
      this.view = false;
      this.cancel(this.oldStateItem);
      this.$refs.form.reset();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteUser(this.item.id);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      if (!this.repeatedElement(this.itemSelected, this.userList, ['username', 'email'], 'user')) {
        this.showLoading();
        this.itemSelected.id === '' || this.itemSelected.id === undefined ?
            this.createUser(this.itemSelected) :
            this.editUser(this.itemSelected);
        setTimeout(() => this.$refs.form.reset(), 1000);
      }
    }
  },
  computed: {
    ...mapGetters({
      roleList: 'role/roleList',
      userList: 'user/userList',
      lengthRules: 'general/lengthRules',
      emailRules: 'user/emailRules',
      language: 'user/language',
      headers: 'user/headers',
      addButton: 'user/addButton',
      userIdLogged: 'login/id'
    }),
    ...mapState({
      editOrAddState: (state) => state.user.editOrAdd,
      itemSelectedState: (state) => state.user.itemSelected
    }),
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('user/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('user/SET_ITEM_SELECTED', {data});
      }
    },
    maxDays() {
      const date = new Date();
      date.setFullYear(date.getFullYear() - 13);
      return date.toISOString();
    }
  }
};
</script>
