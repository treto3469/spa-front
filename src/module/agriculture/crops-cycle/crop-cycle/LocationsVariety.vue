<template>
  <v-row>
    <v-col class="pa-0">
      <v-data-table
          :headers="locationVarietyHeaders"
          :items.sync="itemSelected.cropCycleVarietyList"
      >

        <template v-slot:item.location="{ item }">
          {{ itemSelected.locationList.find(f => f.id === item.location).name }}
        </template>
        <template v-slot:item.color="{ item }">
          <v-alert :color="item.color" class="mb-0" max-width="80"/>
        </template>
        <template v-slot:item.space="{ item }">
          {{ item.cropSpacing }}m X {{ item.rowSpacing }}m
        </template>
        <template v-slot:item.plantingArea="{ item }">
          <span v-if="item.plantingAreaUm">
            {{ item.plantingArea }} {{ item.plantingAreaUm.code }}
            <span v-if="item.yieldUm">/ {{ item.yield }} {{ item.yieldUm.code }}</span>
          </span>
        </template>
        <template v-slot:item.action="{ item }">
          <v-icon v-if="hasWriter" :disabled="viewCycle" class="mr-2"
                  small @click="editVariantItem(item)"> mdi-pencil
          </v-icon>
          <v-icon v-if="hasWriter" :disabled="viewCycle"
                  small @click="deleteVariantItem(item)">mdi-delete
          </v-icon>
        </template>
        <template v-slot:top>
          <v-dialog v-model="dialogVariant" max-width="600px" persistent scrollable>
            <template v-slot:activator="{ on }">
              <v-btn v-if="hasWriter" v-on="on" :disabled="viewCycle" class="ml-6" color="primary" small>
                {{ $t('cropCycle.table.variantLocation') }}
              </v-btn>
            </template>
            <v-card>
              <v-card-title small>
                <v-icon v-if="addVariantButton" class="mr-2">mdi-plus-box</v-icon>
                <v-icon v-if="!addVariantButton" class="mr-2"> mdi-pencil-box</v-icon>
                <span class="mr-10">{{
                    addVariantButton ?
                        $t('crops.table.new', {name: $t('crops.table.newVariant')}) :
                        $t('crops.table.edit', {name: $t('crops.table.newVariant')})
                  }} </span>
              </v-card-title>
              <v-divider class="pb-4"/>
              <v-card-text class="pb-0">
                <v-form ref="form" v-model="valid">
                  <v-row justify="space-between">
                    <v-col class="pb-0" cols="12" :md="variant.selectLocation.length < 4 ? 6 : 12">
                      <v-select
                          v-model="variant.selectVariety"
                          :items="itemSelected.crop ? itemSelected.crop.varietyList : []"
                          :label="$t('cropCycle.fields.variety')" :readonly="!addVariantButton" :rules="selectRule"
                          class="required" dense
                          item-text="name" outlined return-object @change="selectVarietyItem()"
                      />
                    </v-col>
                    <v-col class="pb-0" cols="12" :md="variant.selectLocation.length < 4 ? 6 : 12">
                      <v-autocomplete
                          v-model="variant.selectLocation"
                          :dense="variant.selectLocation.length < 4" :disabled="selectAll"
                          :items="itemSelected.locationList" :label="$t('cropCycle.fields.locations')"
                          :readonly="!addVariantButton" :rules="selectAll ? [] : selectRule" class="required"
                          :hint="`${hintAreaSum} ha`" persistent-hint deletable-chips
                          item-text="name" item-value="id" :small-chips="addVariantButton"
                          multiple outlined return-object @change="selectLocationsItem()"
                      />
                    </v-col>
                  </v-row>
                  <v-row v-if="variant.selectVariety" justify="space-between">
                    <v-col class="pt-0" cols="12" md="6">
                      <v-checkbox
                          v-model="variant.resistant"
                          class="my-0 pb-3" hide-details
                          :label="$t('cropCycle.fields.resistant')"
                      />
                      <v-text-field
                          v-model="cropSpacing" :label="$t('cropCycle.fields.cropSpacing')"
                          :rules="dynamicRules(['required', 'thanZero', 'fraction'])"
                          class="required" dense min="0" outlined placeholder=" "
                          suffix="m" type="number" @change="fillPlantsArea()"
                      />
                      <v-text-field
                          v-model="rowSpacing" :label="$t('cropCycle.fields.rowSpacing')"
                          :rules="dynamicRules(['required', 'thanZero', 'fraction'])"
                          class="required" dense min="0" outlined placeholder=" "
                          suffix="m" type="number" @change="fillPlantsArea()"
                      />
                      <v-text-field
                          v-if="variant.selectLocation.length === 1" v-model="plantCount"
                          :label="$t('cropCycle.fields.plantCount')" :rules="dynamicRules(['required','thanZero'])"
                          class="required"
                          dense
                          outlined placeholder=" " type="number"
                      />
                      <v-menu v-model="menu1" :close-on-content-click="false" offset-y transition="scale-transition">
                        <template v-slot:activator="{ on }">
                          <v-text-field
                              v-on="on" placeholder=" "
                              :label="$t('cropCycle.fields.plantingYear')"
                              :value="variant.plantingYear | formatDate('DD/MM/YYYY')"
                              dense outlined readonly required
                          />
                        </template>
                        <v-date-picker
                            v-model="variant.plantingYear"
                            no-title @input="menu1 = false"
                        />
                      </v-menu>
                      <v-text-field
                          v-model="variant.clone"
                          :label="$t('cropCycle.fields.clone')"
                          dense outlined placeholder=" "
                      />
                    </v-col>
                    <v-col class="pt-0" cols="12" md="6">
                      <v-checkbox
                          v-model="selectAll"
                          class="my-0 pb-3" hide-details
                          :label="$t('general.text.selectAll')"
                      />
                      <v-text-field
                          v-model="variant.selectVariety.color"
                          :label="$t('cropCycle.fields.color')"
                          append-icon="mdi-format-color-fill"
                          :background-color="variant.selectVariety.color"
                          dense outlined placeholder=" " readonly
                      />
                      <v-text-field
                          v-model="variant.plantingAreaYield"
                          :label="$t('cropCycle.fields.plantingArea')"
                          dense min="0" placeholder=" "
                          readonly outlined
                      />
                      <v-text-field
                          v-model="variant.graft"
                          :label="$t('cropCycle.fields.graft')"
                          dense outlined placeholder=" "
                      />
                      <v-text-field
                          v-model="variant.failuresPercent"
                          :label="$t('cropCycle.fields.failuresPercent')"
                          dense outlined placeholder=" "
                      />
                      <v-text-field
                          v-if="variant.selectLocation.length === 1" v-model="area"
                          :hint="$t('cropCycle.fields.areaTotal',{area: variant.selectLocation[0].area})"
                          :label="$t('cropCycle.fields.area')"
                          :rules="dynamicRules(['required','thanZero','fraction'])" class="required" dense
                          outlined
                          persistent-hint placeholder=" " suffix="ha" type="number" @change="fillPlantsArea()"
                      />
                      <v-text-field
                          v-if="variant.selectLocation.length === 1"
                          v-model="variant.rowNumber"
                          :label="$t('cropCycle.fields.rowNumber')"
                          dense outlined placeholder=" "
                      />
                    </v-col>
                  </v-row>
                </v-form>
              </v-card-text>
              <v-divider/>
              <v-card-actions class="card-action">
                <v-spacer/>
                <v-btn class="mr-2" color="grey" outlined small tile @click="close">
                  {{ $t('crops.dialog.cancel') }}
                </v-btn>
                <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="saveItem">
                  {{ $t('crops.dialog.save') }}
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </template>
      </v-data-table>
    </v-col>
  </v-row>
</template>

<script>
import {mapActions, mapGetters, mapState} from 'vuex';

export default {
  name: 'LocationsVariety',
  props: {
    viewCycle: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      area: 0,
      plantCount: 0,
      rowSpacing: 0,
      cropSpacing: 0,
      menu1: false,
      valid: false,
      selectAll: false,
      dialogVariant: false,
      addVariantButton: true,
      oldStateVariant: {},
      hasWriter: this.$route.meta.hasWriter,
    };
  },
  methods: {
    ...mapActions({
      addLocationVariety: 'cropCycle/addLocationVariety',
      editLocationVariety: 'cropCycle/editLocationVariety',
      deleteLocationVariety: 'cropCycle/deleteLocationVariety',
      resetLocationVariety: 'cropCycle/resetLocationVariety',
    }),
    saveItem() {
      if (this.addVariantButton) {
        if (this.selectAll) {
          this.variant.selectLocation = [...this.itemSelected.locationList];
        }
        this.addLocationVariety({
          area: this.area,
          rowSpacing: this.rowSpacing,
          cropSpacing: this.cropSpacing,
          plantCount: this.plantCount
        });
      } else {
        this.oldStateVariant.area = this.area;
        this.oldStateVariant.plantingYear = this.variant.plantingYear;
        this.oldStateVariant.rowSpacing = this.rowSpacing;
        this.oldStateVariant.cropSpacing = this.cropSpacing;
        this.oldStateVariant.plantCount = this.plantCount;
        this.oldStateVariant.rowNumber = this.variant.rowNumber;
        this.oldStateVariant.resistant = this.variant.resistant;
        this.oldStateVariant.graft = this.variant.graft;
        this.oldStateVariant.failuresPercent = this.variant.failuresPercent;
        this.oldStateVariant.clone = this.variant.clone;
        this.editLocationVariety(this.oldStateVariant);
      }
      this.oldStateVariant = {};
      this.close();
    },
    editVariantItem(item) {
      this.dialogVariant = true;
      this.addVariantButton = false;
      this.oldStateVariant = JSON.parse(JSON.stringify(item));
      this.variant.selectVariety = this.itemSelected.crop.varietyList.find((f) => f.id === item.variety.id);
      if (this.variant.selectVariety &&
          this.variant.selectVariety.plantingArea > 0 && this.variant.selectVariety.yield > 0) {
        this.variant.plantingAreaYield =
            `${this.variant.selectVariety.plantingArea} ${this.variant.selectVariety.plantingAreaUm.code} / ${this.variant.selectVariety.yield} ${this.variant.selectVariety.yieldUm.code}`;
      }
      this.variant.selectLocation = [this.itemSelected.locationList.find((f) => f.id === item.location)];
      this.variant.plantingYear = item.plantingYear;
      this.variant.rowNumber = item.rowNumber;
      this.rowSpacing = item.rowSpacing;
      this.cropSpacing = item.cropSpacing;
      this.area = item.area;
      this.plantCount = item.plantCount;
      this.variant.resistant = item.resistant;
      this.variant.graft = item.graft;
      this.variant.failuresPercent = item.failuresPercent;
      this.variant.clone = item.clone;
    },
    deleteVariantItem(item) {
      this.deleteLocationVariety(item);
    },
    close() {
      this.area = 0;
      this.plantCount = 0;
      this.selectAll = false;
      this.dialogVariant = false;
      this.addVariantButton = true;
      this.resetLocationVariety(this.oldStateVariant);
      this.oldStateVariant = {};
      setTimeout(() => this.$refs.form.resetValidation(), 100);
    },
    selectVarietyItem() {
      this.rowSpacing = this.variant.selectVariety.rowSpacing;
      this.cropSpacing = this.variant.selectVariety.cropSpacing;
      this.variant.resistant = this.variant.selectVariety.resistant;
      if (this.variant.selectVariety.plantingArea > 0 && this.variant.selectVariety.yield > 0) {
        this.variant.plantingAreaYield =
            `${this.variant.selectVariety.plantingArea} ${this.variant.selectVariety.plantingAreaUm.code} / ${this.variant.selectVariety.yield} ${this.variant.selectVariety.yieldUm.code}`;
      }
    },
    selectLocationsItem() {
      if (this.variant.selectLocation.length === 1) {
        this.area = Number.parseFloat(this.variant.selectLocation[0].area);
        const areaUsed =
            this.itemSelected.cropCycleVarietyList.find((f) => f.location === this.variant.selectLocation[0].id);
        if (areaUsed) {
          this.area = (this.area - areaUsed.area).toFixed(3);
        }
        if (this.variant.selectVariety) {
          this.plantCount = Math.round((10000 / (this.rowSpacing * this.cropSpacing)) * this.area);
        }
      }
    },
    fillPlantsArea() {
      if (this.variant.selectVariety && this.variant.selectLocation.length === 1) {
        this.plantCount = Math.round((10000 / (this.rowSpacing * this.cropSpacing)) * this.area);
      }
    }
  },
  computed: {
    ...mapGetters({
      unitsList: 'units/unitsList',
      cropsList: 'crops/cropsList',
      selectRule: 'general/selectRule',
      dynamicRules: 'general/dynamicRules',
      locationVarietyHeaders: 'cropCycle/locationVarietyHeaders'
    }),
    ...mapState({
      variantState: (state) => state.cropCycle.variant,
      itemSelectedState: (state) => state.cropCycle.itemSelected
    }),
    itemSelected: {
      get() {
        return this.itemSelectedState;
      },
      set(data) {
        this.$store.commit('cropCycle/SET_ITEM_SELECTED', {data});
      }
    },
    variant: {
      get() {
        return this.variantState;
      },
      set(data) {
        this.$store.commit('cropCycle/SET_VARIANT_SELECTED', {data});
      }
    },
    hintAreaSum() {
      return this.variant.selectLocation.reduce((total, item) => total += item.area, 0).toFixed(2);
    }
  }
};
</script>
