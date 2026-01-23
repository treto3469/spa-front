<template>
  <v-app>
    <v-main>
      <v-container>
        <v-row justify="center">
          <v-stepper v-model="stepper" :alt-labels="true" style="width: 1000px">
            <v-stepper-header>
              <v-stepper-step :complete="stepper > 1" step="1">
                {{ $t('gettingStarted.table.language') }}
              </v-stepper-step>
              <v-divider/>
              <v-stepper-step :complete="stepper > 2" step="2">
                {{ $t('gettingStarted.table.company') }}
              </v-stepper-step>
              <v-divider/>
              <v-stepper-step :complete="stepper > 3" step="3">
                {{ $t('gettingStarted.table.land') }}
              </v-stepper-step>
            </v-stepper-header>
            <v-stepper-items>
              <v-stepper-content step="1">
                <v-card class="mb-12">
                  <v-form ref="form1" v-model="valid1">
                    <v-row justify="center">
                      <v-col cols="12" md="6">
                        <v-select
                            v-model="itemSelected.step1.language"
                            :items="language"
                            :label="$t('gettingStarted.fields.language')"
                            :rules="requireRules" class="required"
                            item-text="text" item-value="value"
                            required
                            @change="languageChange()"
                        />
                      </v-col>
                    </v-row>
                  </v-form>
                </v-card>
                <v-btn :disabled="!valid1" color="primary" @click="step1">
                  {{ $t('gettingStarted.table.continue') }}
                </v-btn>
              </v-stepper-content>
              <v-stepper-content step="2">
                <v-card class="mb-12">
                  <v-form ref="form1" v-model="valid2">
                    <v-row justify="start">
                      <v-col cols="12" md="6">
                        <v-text-field
                            v-model="itemSelected.step2.createCompanyDTO.name"
                            :counter="100"
                            :label="$t('gettingStarted.fields.name')"
                            :rules="lengthRules(100)"
                            class="required" required
                        />
                        <v-autocomplete
                            v-model="itemSelected.step2.createCompanyDTO.country"
                            :clearable="true"
                            :items="countryList"
                            :label="$t('items.fields.countryOfOrigin')" :rules="requireRules"
                            class="required"
                            item-text="name" item-value="name"
                            required
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-checkbox v-model="itemSelected.step2.sgpaConnected"
                                    :label="$t('gettingStarted.fields.sgpaConnected')"
                                    class="mx-2"/>
                        <v-autocomplete
                            v-model="itemSelected.step2.createCompanyDTO.currency"
                            :items="currencyList | onlyEnabled"
                            :label="$t('itemPrice.fields.currency')" :rules="selectRule"
                            class="required" item-text="name" required
                            return-object
                        />
                      </v-col>
                    </v-row>
                    <v-row v-if="!itemSelected.step2.sgpaConnected" justify="start">
                      <v-col cols="12" md="6">
                        <v-text-field
                            v-model="itemSelected.step2.createUser.firstName"
                            :label="$t('user.fields.firstName')"
                            :rules="lengthRules(100)"
                            class="required" required
                        />
                        <v-text-field
                            v-model="itemSelected.step2.createUser.lastName"
                            :label="$t('user.fields.lastName')"
                        />
                        <v-text-field
                            v-model="itemSelected.step2.createUser.username"
                            :label="$t('user.fields.username')"
                        />
                        <v-text-field
                            v-model="itemSelected.step2.createUser.password"
                            :append-icon="show ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                            :label="$t('user.fields.password')" :rules="lengthRules(250)"
                            :type="show ? 'text' : 'password'"
                            class="required"
                            required @click:append="show = !show"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                            v-model="itemSelected.step2.createUser.middleName"
                            :label="$t('user.fields.middleName')"
                        />
                        <v-text-field
                            v-model="itemSelected.step2.createUser.email"
                            :label="$t('user.fields.email')"
                            :rules="emailRules" class="required" required
                            type="email"
                        />
                        <v-text-field
                            v-model="itemSelected.step2.createUser.phone"
                            :label="$t('user.fields.phone')"
                        />
                        <v-select
                            v-model="itemSelected.language"
                            :items="language"
                            :label="$t('user.fields.language')" item-text="text"
                            item-value="value"
                        />
                      </v-col>
                    </v-row>
                  </v-form>
                </v-card>
                <v-btn :disabled="!valid2" color="primary" @click="step2">
                  {{ $t('gettingStarted.table.continue') }}
                </v-btn>
              </v-stepper-content>
              <v-stepper-content step="3">
                <v-card class="mb-12">
                  <v-form ref="form2" v-model="valid3">
                    <v-row justify="start">
                      <v-col cols="12" md="5">
                        <v-text-field
                            v-model="credentials.username"
                            :label="$t('auth.fields.username')"
                            :rules="requireRules"
                            class="required"
                            name="username"
                            prepend-icon="mdi-account"
                            type="text"
                        />
                      </v-col>
                      <v-col cols="12" md="5">
                        <v-text-field
                            id="password"
                            v-model="credentials.password"
                            :append-icon="show ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                            :label="$t('auth.fields.password')"
                            :rules="requireRules"
                            :type="show ? 'text' : 'password'"
                            class="required"
                            name="password"
                            prepend-icon="mdi-lock"
                            @click:append="show = !show"
                        />
                      </v-col>
                      <v-col class="pt-6" cols="6" md="2">
                        <v-btn
                            :disabled="checkLoginD"
                            :loading="loading"
                            color="primary"
                            @click="checkLoginAction">
                          {{ $t('gettingStarted.table.checkLogin') }}
                        </v-btn>
                      </v-col>
                    </v-row>
                    <v-row v-if="sgpaConnected" justify="start">
                      <v-col cols="12" md="6">
                        <v-select
                            v-model="itemSelected.step3.unitList" :items="unitsFarm"
                            :label="$t('gettingStarted.fields.units')" :rules="selectRule"
                            class="required" item-text="name"
                            multiple required return-object
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-select
                            v-model="itemSelected.step3.defaultUnitCode"
                            :items="itemSelected.step3.unitList"
                            :label="$t('gettingStarted.fields.default')" :rules="selectRule"
                            class="required"
                            item-text="name"
                            required
                            return-object
                        />
                      </v-col>
                    </v-row>
                    <v-row v-else justify="start">
                      <v-col cols="12">
                        <v-file-input
                            v-model="itemSelected.step3.file"
                            :label="$t('farms.fields.file')"
                            accept=".kml,.kmz,.gpx" append-icon="mdi-upload"
                            show-size @change="loadFile(false)"
                        />
                      </v-col>
                      <v-row v-if="listMap.length !== 0" class="px-5" justify="start">
                        <v-col cols="12">
                          <v-banner class="text-center">
                            {{ $t('farms.fields.mapping') }}
                          </v-banner>
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.nomeFazenda"
                              :items="listMap" :label="$t('farms.fields.nameUnit')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                          <v-text-field
                              v-if="itemSelected.step3.mapping.nomeFazenda.id === 0"
                              v-model="itemSelected.step3.defaultUnitCode.name"
                              :placeholder="$t('farms.fields.nameUnit')" :rules="requireRules" class="required"
                              dense
                          />
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.cdFazenda"
                              :items="listMap" :label="$t('farms.fields.unitCode')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                          <v-text-field
                              v-if="itemSelected.step3.mapping.cdFazenda.id === 0"
                              v-model="itemSelected.step3.defaultUnitCode.unitCode"
                              :placeholder="$t('farms.fields.unitCode')" :rules="requireRules" class="required"
                              dense
                          />
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.areaTotal"
                              :items="listMap" :label="$t('farms.fields.areaTotal')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.cdTalhao"
                              :items="listMap" :label="$t('farms.fields.cdTalhao')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.cdZona"
                              :items="listMap" :label="$t('farms.fields.cdZona')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                          <v-text-field
                              v-if="itemSelected.step3.mapping.cdZona.id === 0"
                              v-model="itemSelected.step3.mapping.ccdZona"
                              :placeholder="$t('farms.fields.cdZona')" :rules="requireRules" class="required"
                              dense
                          />
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-select
                              v-model="itemSelected.step3.mapping.descTalhao"
                              :items="listMap" :label="$t('farms.fields.descTalhao')"
                              :rules="selectRule" class="required" dense
                              item-text="name" return-object
                          />
                          <v-text-field
                              v-if="itemSelected.step3.mapping.descTalhao.id === 0"
                              v-model="itemSelected.step3.mapping.cdescTalhao"
                              :placeholder="$t('farms.fields.descTalhao')" :rules="requireRules" class="required"
                              dense
                          />
                        </v-col>
                      </v-row>
                    </v-row>
                  </v-form>
                </v-card>
                <v-btn :disabled="!valid3" color="primary" @click="step3">
                  {{ $t('gettingStarted.table.finish') }}
                </v-btn>
              </v-stepper-content>
            </v-stepper-items>
          </v-stepper>
        </v-row>
      </v-container>
      <v-dialog v-model="dialog" persistent width="450">
        <v-card color="primary" dark>
          <v-card-text>
            {{ $t('gettingStarted.table.configLoad') }}
            <v-progress-linear class="mb-0" color="white" indeterminate/>
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-main>
  </v-app>
</template>

<script>
import importFile from '@/mixins/importFile';
import {mapActions, mapGetters, mapState} from 'vuex';

export default {
  name: 'GettingStarted',
  mixins: [importFile],
  data: () => ({
    show: false,
    valid1: false,
    valid2: false,
    valid3: false,
    listMap: [],
    credentials: {
      username: '',
      password: ''
    }
  }),
  created() {
    this.$store.commit('general/SET_LAYOUT', 'Login');
    this.fetchListCountry();
    this.fetchGlobalConfig();
    this.fetchListCurrency();
  },
  methods: {
    ...mapActions({
      fetchListCurrency: 'currency/fetchListCurrency',
      fetchListFarms: 'farms/fetchListFarms',
      fetchListCountry: 'items/fetchListCountry',
      fetchGlobalConfig: 'gettingStarted/fetchGlobalConfig',
      checkLogin: 'gettingStarted/checkLogin',
      step1: 'gettingStarted/step1',
      step2: 'gettingStarted/step2',
      step3: 'gettingStarted/step3',
      step4: 'gettingStarted/step4',
      step5: 'gettingStarted/step5',
      test: 'gettingStarted/test'
    }),
    checkLoginAction() {
      this.checkLogin(this.credentials);
    },
    languageChange(...l) {
      const lang = l.length === 0 ? this.itemSelected.step1.language : l[0];
      this.$i18n.locale = lang;
      this.$vuetify.lang.current = lang;
      localStorage.setItem('locale', lang);
    }
  },
  watch: {
    locale: 'languageChange'
  },
  computed: {
    ...mapGetters({
      farmList: 'farms/farmList',
      currencyList: 'currency/currencyList',
      countryList: 'items/countryList',
      units: 'gettingStarted/units',
      loading: 'gettingStarted/loading',
      locale: 'gettingStarted/locale',
      sgpaConnected: 'gettingStarted/sgpaConnected',
      stepper: 'gettingStarted/stepper',
      dialog: 'gettingStarted/dialog',
      language: 'gettingStarted/language',
      requireRules: 'general/requireRules',
      lengthRules: 'general/lengthRules',
      selectRule: 'general/selectRule',
      emailRules: 'user/emailRules',
    }),
    ...mapState({
      itemSelectedState: (state) => state.gettingStarted.itemSelected
    }),
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('gettingStarted/SET_ITEM_SELECTED', {data});
      }
    },
    checkLoginD() {
      return !(this.credentials.username !== '' && this.credentials.username !== undefined &&
          this.credentials.password !== '' && this.credentials.password !== undefined);
    },
    unitsFarm() {
      return this.units.length !== 0 ? this.units : this.farmList;
    }
  }
};
</script>
