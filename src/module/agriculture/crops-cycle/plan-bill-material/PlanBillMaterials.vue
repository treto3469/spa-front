<template>
  <v-container class="pa-0" fluid>
    <v-divider/>
    <v-tabs v-model="tabs" background-color="#f3f3f3" color="primary" left>
      <v-tab>
        {{ $t('projectsBill.table.titleMRequired') }}
      </v-tab>
      <v-tab>
        {{ $t('projectsBill.table.titleEquipment') }}
      </v-tab>
      <v-tab v-if="(project && project.fieldTask.code === 'Harvest')">
        {{ $t('projectsBill.table.titleMProduced') }}
      </v-tab>
      <v-tab-item>
        <v-card-title small>
          <v-icon class="mr-2">mdi-view-list</v-icon>
          <span
              class="mr-10"> {{
              $t('projectsBill.table.list', {title: $t('projectsBill.table.titleMRequired')})
            }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('projectsBill.table.new', {name: $t('projectsBill.table.titleMRequired')}) }}
          </v-btn>
          <v-spacer/>
          <v-text-field
              v-model="search1" :hide-details="true"
              :label="$t('projectsTask.table.search')" class="search" clearable
              dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
          />
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="projectTaskMaterialRequired"
            :items-per-page="15"
            :search="search1"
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
                    {{ $t('projectsBill.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('projectsBill.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-tab-item>
      <v-tab-item>
        <v-card-title small>
          <v-icon class="mr-2">mdi-view-list</v-icon>
          <span class="mr-10"> {{
              $t('projectsBill.table.list', {title: $t('projectsBill.table.titleEquipment')})
            }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('projectsBill.table.new', {name: $t('projectsBill.table.titleEquipment')}) }}
          </v-btn>
          <v-spacer/>
          <v-text-field
              v-model="search" :hide-details="true"
              :label="$t('projectsTask.table.search')" class="search" clearable
              dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
          />
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="projectTaskEquipmentRequired"
            :items-per-page="15"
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
                    {{ $t('projectsBill.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('projectsBill.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-tab-item>
      <v-tab-item>
        <v-card-title small>
          <v-icon class="mr-2">mdi-view-list</v-icon>
          <span
              class="mr-10"> {{
              $t('projectsBill.table.list', {title: $t('projectsBill.table.titleMProduced')})
            }}</span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEdit">
            <v-icon>mdi-plus</v-icon>
            {{ $t('projectsBill.table.new', {name: $t('projectsBill.table.titleMProduced')}) }}
          </v-btn>
          <v-spacer/>
          <v-text-field
              v-model="search2" :hide-details="true"
              :label="$t('projectsTask.table.search')" class="search"
              clearable dense
              outlined prepend-inner-icon="mdi-magnify" rounded single-line style="max-width: 300px"
          />
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headers"
            :items="projectTaskMaterialProduced"
            :items-per-page="15"
            :search="search2"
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
                    {{ $t('projectsBill.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('projectsBill.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-tab-item>
    </v-tabs>
    <v-row justify="center">
      <v-dialog v-model="editOrAdd" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                tabs === 0 ? (addButton ? $t('projectsBill.table.new', {name: $t('projectsBill.table.titleMRequired')}) :
                    $t('projectsBill.table.edit', {name: $t('projectsBill.table.titleMRequired')})) :
                    tabs === 1 ? (addButton ? $t('projectsBill.table.new', {name: $t('projectsBill.table.titleEquipment')}) :
                        $t('projectsBill.table.edit', {name: $t('projectsBill.table.titleEquipment')})) :
                        (addButton ? $t('projectsBill.table.new', {name: $t('projectsBill.table.titleMProduced')}) :
                            $t('projectsBill.table.edit', {name: $t('projectsBill.table.titleMProduced')}))
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-between">
                <v-col cols="12" md="6">
                  <v-autocomplete
                      v-if="tabs === 1"
                      v-model="itemSelected.asset"
                      :hide-selected="true" :items="assetList"
                      :label="$t('projectsBill.fields.item')" :rules="requireRules"
                      class="required" dense item-text="name" outlined
                      placeholder=" " return-object @change="fillValue"
                  />
                  <v-autocomplete
                      v-else v-model="itemSelected.item"
                      :hide-selected="true"
                      :items="itemsList | onlyEnabled |  onlyEquipment(tabs === 1 ? 'equipment' : 'material')"
                      :label="$t('projectsBill.fields.item')" :rules="requireRules"
                      class="required" dense
                      item-text="name" outlined
                      placeholder=" " return-object @change="fillValue"
                  />
                  <v-currency
                      v-model="itemSelected.planRate"
                      :label="$t('projectsBill.fields.planRate')"
                      :rules="requireRules" class="required"
                      @change="calculateCost()"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="itemSelected.planQuantity" :label="$t('projectsBill.fields.planQuantity')"
                      :rules="dynamicRules(['require','integer'])" :suffix="itemSelected.item ?
                        itemSelected.item.stockMeasurementUnit ?
                          itemSelected.item.stockMeasurementUnit.code : '': ''" class="required"
                      dense outlined placeholder=" "
                      type="number" @change="calculateCost()"
                  />
                  <v-currency
                      v-model="itemSelected.planAmount"
                      :label="$t('projectsBill.fields.planAmount')"
                      readonly
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
              {{ $t('projectsBill.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('projectsBill.dialog.save') }}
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
            {{ $t('projectsBill.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('projectsBill.dialog.message') }}
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('projectsBill.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('projectsBill.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import VCurrency from '@/components/VCurrency';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'PlanBillMaterials',
  components: {VCurrency},
  data() {
    return {
      item: '',
      search: '',
      search1: '',
      search2: '',
      valid: false,
      dialog: false,
      oldStateItem: {},
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      reset: 'projectsBill/reset',
      createBillMaterials: 'projectsBill/createBillMaterials',
      editBillMaterials: 'projectsBill/editBillMaterials',
      deleteBillMaterials: 'projectsBill/deleteBillMaterials',
      showNotify: 'general/showNotify'
    }),
    ...mapMutations({
      addOrEdit: 'projectsBill/addOrEdit',
      cancel: 'projectsBill/cancel',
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
    },
    closeView() {
      this.cancel(this.oldStateItem);
      this.$refs.form.reset();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteBillMaterials(this.item);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      const use = this.project.taskAppointmentList
          .filter((f) => f.materialAppointmentList
              .find((m) => m.billMaterial === item.id));
      if (use.length === 0) {
        this.dialog = true;
        this.item = item;
      } else {
        this.showNotify({text: this.$t('projectsBill.notification.deleteErrorUse'), type: 'error'});
      }
    },
    save() {
      this.showLoading();
      this.tabs === 1 ?
          this.itemSelected.materialType = 'Equipments' :
          this.tabs === 0 ?
              this.itemSelected.materialType = 'Supplies' :
              this.itemSelected.materialType = 'Produced';

      if (this.project) {
        this.itemSelected.projectTask = {id: this.project.id};
      }
      (this.itemSelected.id === '' || this.itemSelected.id === undefined || !this.itemSelected.idT) ?
          this.createBillMaterials(this.itemSelected) :
          this.editBillMaterials(this.itemSelected);
      setTimeout(() => this.$refs.form.reset(), 1000);
    },
    fillValue() {
      if (this.itemSelected.item) {
        if (this.itemSelected.item.itemPriceList.length !== 0) {
          this.itemSelected.planRate = this.itemSelected.item.itemPriceList[0].planRate;
        }
      }
    },
    calculateCost() {
      const planQuantity = Number.parseInt(this.itemSelected.planQuantity);
      if (this.itemSelected.planRate > 0 && planQuantity > 0) {
        this.itemSelected.planAmount = this.itemSelected.planRate * planQuantity;
      }
    },
  },
  computed: {
    ...mapGetters({
      assetList: 'asset/assetList',
      itemsList: 'items/itemsList',
      requireRules: 'general/requireRules',
      dynamicRules: 'general/dynamicRules',
      headers: 'projectsBill/headers',
      addButton: 'projectsBill/addButton',
      materialList: 'projectsBill/materialList',
      title: 'projectsBill/title',
      project: 'projectsBill/project',
      projectTaskEquipmentRequired: 'projectsBill/projectTaskEquipmentRequired',
      projectTaskMaterialProduced: 'projectsBill/projectTaskMaterialProduced',
      projectTaskMaterialRequired: 'projectsBill/projectTaskMaterialRequired',
    }),
    ...mapState({
      tabsState: (state) => state.projectsBill.tabs,
      editOrAddState: (state) => state.projectsBill.editOrAdd,
      itemSelectedState: (state) => state.projectsBill.itemSelected
    }),
    tabs: {
      get() {
        return this.tabsState;
      },
      set(value) {
        this.$store.commit('projectsBill/CHANGE_TABS', {value});
      }
    },
    editOrAdd: {
      get() {
        return this.editOrAddState;
      },
      set(value) {
        this.$store.commit('projectsBill/SET_EDIT_OR_ADD', {value});
      }
    },
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('projectsBill/SET_ITEM_SELECTED', {data});
      }
    }
  }
};
</script>

<style scoped>
.v-tab--active {
  background-color: white;
}
</style>
