<template>
  <v-row justify="center">
    <v-dialog v-model="editOrAdd" max-width="850px" persistent scrollable>
      <v-card class="mx-auto">
        <v-card-title small>
          <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
          <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
          <span class="mr-10">
              {{
              addButton ? $t('crops.table.new', {name: $t('crops.table.title')}) :
                  $t('crops.table.edit', {name: $t('crops.table.title')})
            }}
            </span>
        </v-card-title>
        <v-divider class="pb-4"/>
        <v-card-text class="pb-0">
          <v-form ref="form" v-model="valid">
            <v-row justify="space-between">
              <v-col class="pb-0" cols="12" md="6">
                <v-text-field
                    v-model="itemSelected.cropName" :counter="80"
                    :label="$t('crops.fields.cropName')" :rules="lengthRules(80)"
                    class="required" dense
                    outlined placeholder=" "
                />
                <v-text-field
                    v-model="itemSelected.scientificName" :counter="40"
                    :label="$t('crops.fields.scientificName')" :rules="lengthRules(40)"
                    class="required font-italic" dense
                    outlined placeholder=" "
                />
              </v-col>
              <v-col class="pb-0" cols="12" md="6">
                <v-text-field
                    v-model="itemSelected.category" :counter="80"
                    :label="$t('crops.fields.category')" :rules="lengthRules(80)"
                    class="required" dense
                    outlined placeholder=" "
                />
                <v-select v-model="itemSelected.cropType" :clearable="true" :hide-selected="true"
                          :items="cropTypes" :label="$t('crops.fields.cropType')"
                          :rules="selectRule" class="required" dense
                          item-text="text" item-value="value"
                          outlined placeholder=" "
                />
              </v-col>
            </v-row>
          </v-form>
          <v-row class="my-0 ml-n6 mr-n6">
            <v-col class="pa-0">
              <v-data-table
                  :headers="headersVariant" hide-default-footer
                  :items="itemSelected.varietyList" :items-per-page="10" dense
              >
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
                <template v-slot:item.resistant="{ item }">
                  <v-icon v-if="item.resistant" class="ml-7" color="green darken-1">
                    mdi-checkbox-marked-circle
                  </v-icon>
                  <v-icon v-else class="ml-7" color="red darken-1">
                    mdi-close-circle
                  </v-icon>
                </template>
                <template v-slot:item.action="{ item }">
                  <v-icon v-if="hasWriter" class="mr-2" small
                          @click="editVariantItem(item)"> mdi-pencil
                  </v-icon>
                  <v-icon v-if="hasWriter" small
                          @click="deleteVariantItem(item)">mdi-delete
                  </v-icon>
                </template>
                <template v-slot:top>
                  <v-dialog v-model="dialogVariant" max-width="750px" persistent scrollable>
                    <template v-slot:activator="{ on }">
                      <v-btn v-if="hasWriter" v-on="on" class="ml-6" color="primary" small>
                        <v-icon>mdi-plus</v-icon>
                        {{ $t('crops.table.new', {name: $t('crops.table.newVariant')}) }}
                      </v-btn>
                    </template>
                    <v-card>
                      <v-card-title small>
                        <v-icon v-if="addVariantButton" class="mr-2">mdi-plus-box</v-icon>
                        <v-icon v-if="!addVariantButton" class="mr-2"> mdi-pencil-box</v-icon>
                        <span class="mr-10">
                          {{
                            addVariantButton ?
                                $t('crops.table.new', {name: $t('crops.table.newVariant')}) :
                                $t('crops.table.edit', {name: $t('crops.table.newVariant')})
                          }}
                        </span>
                      </v-card-title>
                      <v-divider class="pb-4"/>
                      <v-card-text class="pb-0">
                        <v-form ref="form1" v-model="valid1">
                          <v-row justify="space-between">
                            <v-col class="pb-0" cols="12" md="6">
                              <v-text-field
                                  v-model="variant.name" :counter="80"
                                  :label="$t('crops.fields.cropName')" :rules="lengthRules(80)"
                                  class="required" dense
                                  outlined placeholder=" "
                              />
                              <v-text-field
                                  v-model="variant.cropSpacing" :label="$t('crops.fields.cropSpacing')"
                                  :rules="dynamicRules(['required', 'thanZero', 'fraction'])"
                                  class="required" dense min="0" outlined placeholder=" "
                                  suffix="m" type="number"
                              />
                              <v-text-field
                                  v-model="variant.plantingArea"
                                  :class="{'required': variant.plantingAreaUm}"
                                  :label="$t('crops.fields.plantingArea')"
                                  :suffix="variant.plantingAreaUm ? variant.plantingAreaUm.code : ''"
                                  :rules="variant.plantingAreaUm ?
                                                        dynamicRules(['required', 'thanZero', 'fraction']) : [true]"
                                  dense min="0"
                                  outlined placeholder=" " type="number"
                              />
                              <v-text-field
                                  v-model="variant.yield"
                                  :class="{'required': variant.yieldUm}"
                                  :label="$t('crops.fields.yield')"
                                  :suffix="variant.yieldUm ? variant.yieldUm.code : ''"
                                  :rules="variant.yieldUm ? dynamicRules(['required', 'thanZero', 'fraction']) : [true]"
                                  dense min="0"
                                  outlined placeholder=" " type="number"
                              />
                              <v-checkbox
                                  class="mt-n2"
                                  v-model="variant.resistant"
                                  :label="$t('crops.fields.resistant')"
                              />
                            </v-col>
                            <v-col class="pb-0" cols="12" md="6">
                              <v-menu
                                  ref="menu1" v-model="colorPicker"
                                  :close-on-content-click="false"
                                  max-width="290px"
                                  min-width="290px" offset-y transition="scale-transition"
                              >
                                <template v-slot:activator="{ on, attrs }">
                                  <v-text-field
                                      v-model="variant.color"
                                      v-bind="attrs"
                                      v-on="on" :label="$t('crops.fields.color')"
                                      append-icon="mdi-format-color-fill"
                                      dense outlined placeholder=" "
                                  />
                                </template>
                                <v-color-picker
                                    v-model="variant.color" :hide-mode-switch="true"
                                    mode.sync="hexa" value="string" @input="menu1 = false"
                                />
                              </v-menu>
                              <v-text-field
                                  v-model="variant.rowSpacing" :label="$t('crops.fields.rowSpacing')"
                                  :rules="dynamicRules(['required', 'thanZero', 'fraction'])"
                                  class="required" dense min="0" outlined placeholder=" "
                                  suffix="m" type="number"
                              />
                              <v-select
                                  v-model="variant.plantingAreaUm"
                                  :class="{'required': variant.plantingArea > 0}" :clearable="true"
                                  :hide-selected="true"
                                  :items="unitsList | unitMeasure(['Area'])"
                                  :label="$t('crops.fields.plantingAreaUm')"
                                  :rules="variant.plantingArea > 0 ? selectRule : [true]" dense
                                  item-text="name" outlined placeholder=" " return-object
                              />
                              <v-select
                                  v-model="variant.yieldUm"
                                  :class="{'required': variant.yield > 0}" :clearable="true"
                                  :hide-selected="true"
                                  :items="unitsList | unitMeasure(['Mass'])"
                                  :label="$t('crops.fields.yieldUm')"
                                  :rules="variant.yield > 0 ? selectRule : [true]" dense
                                  item-text="name" outlined placeholder=" " return-object
                              />
                            </v-col>
                          </v-row>
                        </v-form>
                        <v-row class="ml-n6 mr-n6">
                          <v-col class="pa-0">
                            <v-data-table
                                :headers="headersPhenotypes"
                                :items="variant.phenologicalStateList"
                                :items-per-page="5" dense
                            >
                              <template v-slot:item.action="{ item }">
                                <v-icon v-if="hasWriter" class="mr-2" small
                                        @click="editPhenotypesItem(item)"> mdi-pencil
                                </v-icon>
                                <v-icon v-if="hasWriter" small
                                        @click="deletePhenotypesItem(item)">mdi-delete
                                </v-icon>
                              </template>
                              <template v-slot:top>
                                <v-dialog v-model="dialogPhenotypes" max-width="450px" persistent scrollable>
                                  <template v-slot:activator="{ on }">
                                    <v-btn v-if="hasWriter" v-on="on" class="ml-6" color="primary" small>
                                      <v-icon>mdi-plus</v-icon>
                                      {{ $t('crops.table.new', {name: $t('crops.table.newPhenotypes')}) }}
                                    </v-btn>
                                  </template>
                                  <v-card>
                                    <v-card-title small>
                                      <v-icon v-if="addPhenotypesButton" class="mr-2">mdi-plus-box</v-icon>
                                      <v-icon v-if="!addPhenotypesButton" class="mr-2"> mdi-pencil-box</v-icon>
                                      <span class="mr-10"> {{
                                          addVariantButton ?
                                              $t('crops.table.new', {name: $t('crops.table.newPhenotypes')}) :
                                              $t('crops.table.edit', {name: $t('crops.table.newPhenotypes')})
                                        }} </span>
                                    </v-card-title>
                                    <v-divider class="pb-4"/>
                                    <v-card-text class="pb-0">
                                      <v-form ref="form2" v-model="valid2">
                                        <v-row justify="space-between">
                                          <v-col>
                                            <v-autocomplete
                                                :items="listPhenotypes"
                                                v-model="modelStatePhenotypes.phenologicalState"
                                                :label="$t('crops.fields.phenologicalState')"
                                                item-text="name" item-value="id"
                                                class="required" :rules="selectRule"
                                                outlined placeholder=" " return-object dense
                                            />
                                            <v-text-field
                                                v-model="modelStatePhenotypes.days"
                                                :label="$t('crops.fields.days')"
                                                class="required" :rules="requireRules"
                                                outlined dense placeholder=" "
                                                type="number"
                                            />
                                          </v-col>
                                        </v-row>
                                      </v-form>
                                    </v-card-text>
                                    <v-divider/>
                                    <v-card-actions class="card-action">
                                      <v-spacer/>
                                      <v-btn class="mr-2" color="grey" outlined small tile @click="closePhenotypes">
                                        {{ $t('crops.dialog.cancel') }}
                                      </v-btn>
                                      <v-btn :disabled="!valid2" class="px-5" color="primary" small tile
                                             @click="savePhenotypesItem">
                                        {{ $t('crops.dialog.save') }}
                                      </v-btn>
                                    </v-card-actions>
                                  </v-card>
                                </v-dialog>
                              </template>
                            </v-data-table>
                          </v-col>
                        </v-row>
                      </v-card-text>
                      <v-divider/>
                      <v-card-actions class="card-action">
                        <v-spacer/>
                        <v-btn class="mr-2" color="grey" outlined small tile @click="close">
                          {{ $t('crops.dialog.cancel') }}
                        </v-btn>
                        <v-btn :disabled="!valid1" class="px-5" color="primary" small tile @click="saveItem">
                          {{ $t('crops.dialog.save') }}
                        </v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-dialog>
                </template>
              </v-data-table>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider/>
        <v-card-actions class="card-action">
          <v-spacer/>
          <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
            {{ $t('crops.dialog.cancel') }}
          </v-btn>
          <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
            {{ $t('crops.dialog.save') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import cropsMethod from '@/module/agriculture/crops/crops/mixxin/cropsMethod';

export default {
  name: 'CropsModal',
  mixins: [cropsMethod],
};
</script>