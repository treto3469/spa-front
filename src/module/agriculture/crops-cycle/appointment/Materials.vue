<template>
  <fragment>
    <!--tabContent-->
    <v-tabs v-model="tabs" background-color="#f3f3f3" color="primary" left>
      <v-tab> {{ $t('appointment.table.titleMRequired') }}</v-tab>
      <v-tab> {{ $t('appointment.table.titleEquipment') }}</v-tab>
      <v-tab v-if="(projectTask && projectTask.fieldTask.code === 'Harvest')">
        {{ $t('appointment.table.titleMProduced') }}
      </v-tab>
      <v-tab-item>
        <v-card-title small>
          <v-icon class="mr-2">mdi-view-list</v-icon>
          <span class="mr-10">
            {{ $t('appointment.table.list', {title: $t('appointment.table.titleMRequired')}) }}
          </span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEditMaterial">
            <v-icon>mdi-plus</v-icon>
            {{ $t('appointment.table.new', {name: $t('appointment.table.titleMRequired')}) }}
          </v-btn>
          <v-spacer/>
          <v-text-field
              v-model="search2" :hide-details="true"
              :label="$t('projectsTask.table.search')" class="search" clearable
              dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
          />
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headersMaterial"
            :items="projectTaskMaterialRequired"
            :items-per-page="15"
            :search="search2"
        >
          <template v-slot:item.material="{ item }">
            <span v-if="item.item">{{ item.item.name }}</span>
            <span v-else>{{ itemBill.find((f) => f.idBill === item.billMaterial).name }}</span>
          </template>
          <template v-slot:item.rate="{ item }">
            <currency-input class="currency-disabled" :value="parseFloat(item.rate)"/>
          </template>
          <template v-slot:item.amount="{ item }">
            <currency-input class="currency-disabled" :value="parseFloat(item.amount)"/>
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
                    {{ $t('appointment.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('appointment.table.delete') }}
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
          <span class="mr-10">
            {{ $t('appointment.table.list', {title: $t('appointment.table.titleEquipment')}) }}
          </span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEditMaterial">
            <v-icon>mdi-plus</v-icon>
            {{ $t('appointment.table.new', {name: $t('appointment.table.titleEquipment')}) }}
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
            :headers="headersMaterial"
            :items="projectTaskEquipmentRequired"
            :items-per-page="15"
            :search="search1"
        >
          <template v-slot:item.material="{ item }">
            <span v-if="item.asset">{{ item.asset.name }}</span>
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
                    {{ $t('appointment.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('appointment.table.delete') }}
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
          <span class="mr-10">
            {{ $t('appointment.table.list', {title: $t('appointment.table.titleMProduced')}) }}
          </span>
          <v-btn v-if="hasWriter" color="primary" small @click="addOrEditMaterial">
            <v-icon>mdi-plus</v-icon>
            {{ $t('appointment.table.new', {name: $t('appointment.table.titleMProduced')}) }}
          </v-btn>
          <v-spacer/>
          <v-text-field
              v-model="search3" :hide-details="true"
              :label="$t('projectsTask.table.search')" class="search" clearable
              dense outlined
              prepend-inner-icon="mdi-magnify" rounded single-line style="max-width: 300px"
          />
        </v-card-title>
        <v-divider/>
        <v-data-table
            :headers="headersMaterial"
            :items="projectTaskMaterialProduced"
            :items-per-page="15"
            :search="search3"
        >
          <template v-slot:item.material="{ item }">
            <span v-if="item.item">{{ item.item.name }}</span>
            <span v-else>{{ itemBill.find((f) => f.idBill === item.billMaterial).name }}</span>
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
                    {{ $t('appointment.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('appointment.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      </v-tab-item>
    </v-tabs>
    <!--dialog form -->
    <v-row justify="center">
      <v-dialog v-model="editOrAddMaterial" max-width="700px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon v-if="addButtonMaterial" class="mr-2">mdi-plus-box</v-icon>
            <v-icon v-if="!addButtonMaterial" class="mr-2">mdi-pencil-box</v-icon>
            <span class="mr-10">
              {{
                addButtonMaterial ? $t('appointment.table.new', {name: $t('appointment.table.title')}) :
                    $t('appointment.table.edit', {name: $t('appointment.table.title')})
              }}
            </span>
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-row justify="space-between">
                <v-col cols="12" md="6">
                  <v-autocomplete v-if="tabs === 1"
                                  v-model="materialSelected.selectItem" :items="assetList"
                                  :label="$t('appointment.fields.item')" :rules="requireRules"
                                  class="required" dense item-text="name"
                                  item-value="id" outlined
                                  placeholder=" " return-object @change="fillValue"
                  />
                  <v-autocomplete v-else
                                  v-model="materialSelected.selectItem" :items="itemsList"
                                  :label="$t('appointment.fields.item')" :rules="requireRules"
                                  class="required" dense item-text="name"
                                  item-value="id" outlined
                                  placeholder=" " return-object @change="fillValue"
                  />
                  <v-currency
                      v-model="materialSelected.rate"
                      :label="$t('appointment.fields.rate')"
                      :rules="requireRules"
                      class="required" @change="calculateCost()"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                      v-model="materialSelected.quantity" :label="$t('appointment.fields.quantity')"
                      :rules="dynamicRules(['require','integer'])" :suffix="materialSelected.selectItem ?
                        materialSelected.selectItem.stockMeasurementUnit ?
                          materialSelected.selectItem.stockMeasurementUnit.code : '': ''" class="required"
                      dense outlined placeholder=" " type="number" @change="calculateCost()"
                  />
                  <v-currency
                      v-model="materialSelected.amount"
                      :label="$t('appointment.fields.amount')"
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
              {{ $t('appointment.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
              {{ $t('appointment.dialog.save') }}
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
            {{ $t('appointment.dialog.title') }}
          </v-card-title>
          <v-divider/>
          <v-card-text align="center" class="mt-2 text-subtitle-1">
            <span v-if="tabs === 1">
              {{ $t('appointment.dialog.message1', {type: $t('appointment.table.titleEquipment')}) }}
            </span>
            <span v-if="tabs === 0">
              {{ $t('appointment.dialog.message1', {type: $t('appointment.table.titleMRequired')}) }}
            </span>
            <span v-if="tabs === 2">
              {{ $t('appointment.dialog.message1', {type: $t('appointment.table.Production')}) }}
            </span>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
              {{ $t('appointment.dialog.cancel') }}
            </v-btn>
            <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
              {{ $t('appointment.dialog.accept') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </fragment>
</template>

<script>
import VCurrency from '@/components/VCurrency';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
  name: 'Materials',
  components: {VCurrency},
  data() {
    return {
      item: '',
      search1: '',
      search2: '',
      search3: '',
      view: false,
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
      createMaterials: 'appointment/addMaterials',
      editMaterials: 'appointment/editMaterials',
      deleteMaterials: 'appointment/deleteMaterials',
      closeMaterials: 'appointment/closeMaterials'
    }),
    ...mapMutations({
      cancelMaterial: 'appointment/cancelMaterial',
      addOrEditMaterial: 'appointment/addOrEditMaterial',
    }),
    editItem(item) {
      this.editOrAddMaterial = true;
      this.materialSelected = item;
      item.billMaterial ?
          this.materialSelected.selectItem = this.itemBill.find((f) => f.idBill === item.billMaterial) :
          this.materialSelected.selectItem = item.item;
      this.oldStateItem = Object.assign({}, item);
    },
    closeView() {
      this.cancelMaterial(this.oldStateItem);
      this.$refs.form.reset();
    },
    deleteItemDialog() {
      this.showLoading();
      this.deleteMaterials(this.item);
      this.item = '';
      this.dialog = false;
    },
    deleteItem(item) {
      this.dialog = true;
      this.item = item;
    },
    save() {
      this.showLoading();
      this.tabs === 1 ?
          this.materialSelected.materialType = 'Equipments' :
          this.tabs === 0 ?
              this.materialSelected.materialType = 'Supplies' :
              this.materialSelected.materialType = 'Produced';
      this.materialSelected.selectItem.idBill ?
          this.materialSelected.billMaterial = this.materialSelected.selectItem.idBill :
          this.tabs === 1 ?
              this.materialSelected.asset = this.materialSelected.selectItem :
              this.materialSelected.item = this.materialSelected.selectItem;

      this.materialSelected.id === '' || this.materialSelected.id === undefined ?
          this.createMaterials(this.materialSelected) :
          this.editMaterials(this.materialSelected);
      setTimeout(() => this.$refs.form.reset(), 1000);
    },
    fillValue() {
      if (this.materialSelected.item) {
        if (this.materialSelected.item.itemPriceList.length !== 0) {
          this.materialSelected.rate = this.materialSelected.item.itemPriceList[0].rate;
        }
      }
    },
    calculateCost() {
      const quantity = Number.parseInt(this.materialSelected.quantity);
      if (this.materialSelected.rate > 0 && quantity > 0) {
        this.materialSelected.amount = this.materialSelected.rate * quantity;
      }
    },
  },
  computed: {
    ...mapGetters({
      requireRules: 'general/requireRules',
      selectRule: 'general/selectRule',
      dynamicRules: 'general/dynamicRules',
      assetList: 'asset/assetList',
      itemBill: 'appointment/itemBill',
      itemDiff: 'appointment/itemDiff',
      projectTask: 'appointment/projectTask',
      headersMaterial: 'appointment/headersMaterial',
      addButtonMaterial: 'appointment/addButtonMaterial',
      projectTaskEquipmentRequired: 'appointment/projectTaskEquipmentRequired',
      projectTaskMaterialProduced: 'appointment/projectTaskMaterialProduced',
      projectTaskMaterialRequired: 'appointment/projectTaskMaterialRequired',
    }),
    ...mapState({
      tabsState: (state) => state.appointment.tabs,
      editOrAddMaterialState: (state) => state.appointment.editOrAddMaterial,
      materialSelectedState: (state) => state.appointment.materialAppointment
    }),
    tabs: {
      get() {
        return this.tabsState;
      },
      set(value) {
        this.$store.commit('appointment/CHANGE_TABS', {value});
      }
    },
    materialSelected: {
      get() {
        return this.materialSelectedState;
      },
      set(data) {
        this.$store.commit('appointment/SET_ITEM_MATERIAL_SELECTED', {data});
      }
    },
    editOrAddMaterial: {
      get() {
        return this.editOrAddMaterialState;
      },
      set(value) {
        this.$store.commit('appointment/SET_EDIT_OR_ADD_MATERIAL', {value});
      }
    },
    itemsList() {
      const diffFilter = this.itemDiff.filter((f) => (f.isEquipment === (this.tabs === 1) && f.itemEnabled));
      if (diffFilter.length === 0) {
        return this.itemBill.filter((f) => f.isEquipment === (this.tabs === 1));
      }
      return [].concat(
          [{header: this.$t('appointment.fields.itemBill')}],
          this.itemBill.filter((f) => f.isEquipment === (this.tabs === 1)),
          [{divider: true}, {header: this.$t('appointment.fields.itemDiff')}],
          diffFilter
      );
    }
  }
};
// todo revisar los asset usados
</script>

<style scoped>
.v-tab--active {
  background-color: white;
}
</style>
