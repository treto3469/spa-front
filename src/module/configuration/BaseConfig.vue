<template>
  <v-container fluid>
    <v-app-bar flat class="justify-center d-flex">
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light text-center">
        {{ $t('sideNav.config') }}
      </v-toolbar-title>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <v-tabs
        background-color="#f3f3f3" color="primary"
        next-icon="mdi-arrow-right-bold-box-outline"
        prev-icon="mdi-arrow-left-bold-box-outline"
        show-arrows
    >
      <template v-for="(tab, i) in items">
        <v-tab :key="i">{{ $t(tab.name) }}</v-tab>
        <v-tab-item :key="i">
          <v-row justify="center" style="background: rgb(243, 243, 243) !important;">
            <v-col cols="12" md="4" sm="6" v-for="(ele,index) in tab.items" :key="index">
              <v-card class="elevation-3">
                <v-card-text @click="$router.push({name: ele.name})">
                  <v-row class="text-center" justify="center">
                    <v-col cols="3" align-self="center">
                      <v-icon color="primary" style="font-size: 3rem">{{ ele.icon }}</v-icon>
                    </v-col>
                    <v-divider vertical/>
                    <v-col align-self="center" cols="8">
                      <p class="text-h5"> {{ $t(ele.text) }}</p>
                    </v-col>
                  </v-row>
                </v-card-text>
                <v-divider/>
              </v-card>
            </v-col>
          </v-row>
        </v-tab-item>
      </template>
      <v-tab>{{ $t('sideNav.config') }}</v-tab>
      <v-tab-item>
        <v-container fluid style="min-height: 400px">
          <v-row>
            <v-col>
              <h2>{{ $t('sideNav.configSub.menuTitle') }}</h2>
              <v-divider/>
              <v-radio-group v-model="row" row @change="changeMenu">
                <v-radio :label="$t('sideNav.configSub.menuFloat')" value="true"/>
                <v-radio :label="$t('sideNav.configSub.menuStatic')" value="false"/>
              </v-radio-group>
            </v-col>
            <v-col>
              <v-form v-model="valid">
                <h2>{{ $t('sideNav.configSub.taskTitle') }}</h2>
                <v-divider/>
                <v-checkbox
                    :label="$t('sideNav.configSub.taskClose')"
                    v-model="model.taskClose"
                />
                <v-text-field
                    :label="$t('sideNav.configSub.taskPercent')"
                    v-model="model.taskPercent" :disabled="!model.taskClose"
                    class="required" :rules="dynamicRules(['required','integer','thanZero', 'maxValue'])"
                    type="number" append-outer-icon="mdi-percent-outline"
                    dense outlined placeholder=" "
                />
              </v-form>
              <v-btn color="green darken-1" outlined small tile :disabled="!valid" @click="changeGlobal">
                {{ $t('projectsTask.dialog.save') }}
              </v-btn>
            </v-col>
          </v-row>
        </v-container>
      </v-tab-item>
    </v-tabs>
  </v-container>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';
import Breadcrumbs from '@/components/Breadcrumbs';

export default {
  name: 'BaseConfig',
  components: {Breadcrumbs},
  data() {
    return {
      items: [
        {
          name: 'sideNav.agriculture',
          items: [
            {name: 'farms', text: 'sideNav.farms', icon: 'mdi-city', role: ['Location']},
            {name: 'crops', text: 'sideNav.crops', icon: 'mdi-barley', role: ['Agriculture']},
            {name: 'crops-activity', text: 'sideNav.cropsActivity', icon: 'mdi-file-document', role: ['Agriculture']},
            {name: 'phenotypes', text: 'sideNav.phenotypes', icon: 'mdi-sprout', role: ['Nomenclature']},
            {name: 'field-task', text: 'sideNav.fieldTask', icon: 'mdi-file-document', role: ['Nomenclature']},
          ]
        },
        {
          name: 'sideNav.items',
          items: [
            {name: 'items', text: 'sideNav.items', icon: 'mdi-file-table-outline'},
            {name: 'item-price', text: 'sideNav.itemPrice', icon: 'mdi-cash'},
            {name: 'warehouse', text: 'sideNav.warehouse', icon: 'mdi-warehouse'},
          ]
        },
        {
          name: 'sideNav.asset',
          items: [
            {name: 'asset', text: 'sideNav.asset', icon: 'mdi-truck-outline'},
            {name: 'asset-movement', text: 'sideNav.assetMovement', icon: 'mdi-truck-fast-outline'},
            {name: 'maintenance', text: 'sideNav.maintenance', icon: 'mdi-tools'},
          ]
        },
        {
          name: 'sideNav.vegetableHealth',
          items: [
            {name: 'plague', text: 'sideNav.plague', icon: 'mdi-ladybug', role: ['Agriculture']},
            {name: 'disease', text: 'sideNav.disease', icon: 'mdi-bacteria', role: ['Agriculture']},
          ]
        },
        {
          name: 'sideNav.nomenclature',
          items: [
            {name: 'units', text: 'sideNav.units', icon: 'mdi-pencil-ruler', role: ['Nomenclature']},
            {name: 'item-group', text: 'sideNav.itemGroup', icon: 'mdi-select-group'},
            {
              name: 'agriculture-criteria', text: 'sideNav.agricultureCriteria',
              icon: 'mdi-file-document', role: ['Nomenclature']
            },
            {name: 'address', text: 'sideNav.address', icon: 'mdi-sign-direction', role: ['Configuration']},
            {name: 'equipment', text: 'sideNav.equipment', icon: 'mdi-tractor-variant'},
          ]
        }
      ],
      children: [
        // {title: i18n.t('sideNav.groupUnits'), icon: 'mdi-ruler',
        // href: 'group-units', role: ['Nomenclature']},
        // {title: i18n.t('sideNav.currency'), icon: 'mdi-home-currency-usd',
        // href: 'currency',  role: ['Configuration']}
      ],
      row: localStorage.getItem('expand'),
      valid: false,
      model: {
        taskClose: false,
        taskPercent: 100
      }
    };
  },
  created() {
    this.model.taskClose = this.global.autoCompleteTask;
    this.model.taskPercent = this.global.percentTaskComplete;
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      changeGlobalConfig: 'general/changeGlobalConfig'
    }),
    changeMenu() {
      this.$store.commit('general/CHANGE_SIDE_MENU', this.row === 'true');
      localStorage.setItem('expand', this.row);
    },
    changeGlobal() {
      this.showLoading();
      this.changeGlobalConfig({
        ...this.global,
        autoCompleteTask: this.model.taskClose,
        percentTaskComplete: this.model.taskPercent,
      });
    }
  },
  computed: {
    ...mapGetters({
      expand: 'general/expand',
      dynamicRules: 'general/dynamicRules',
      global: 'general/globalConfig'
    })
  }
};
</script>

<style scoped>
.v-card__text {
  cursor: pointer;
}
</style>
