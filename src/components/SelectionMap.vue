<template>
  <fragment>
    <!--table with locations selected-->
    <v-data-table
        :headers="headers"
        :items="selectedElements"
        :search="search"
    >
      <template v-slot:item.action="{ item }">
        <v-btn icon @click="deleteLocation(item)" :disabled="view">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
      <template v-slot:item.location.action="{ item }">
        <v-btn icon @click="deleteLocation(item)" :disabled="item.progress > 0">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
      <template v-slot:item.realArea="props">
        <v-edit-dialog
            :return-value.sync="props.item.area"
            :cancel-text="$t('locations.dialog.cancel')"
            :save-text="$t('locations.dialog.save')"
            large persistent @save="save"
        >
          <div>{{ props.item.area }}
            <v-icon small class="ml-2">mdi-pencil</v-icon>
          </div>
          <template v-slot:input>
            <div class="mt-4 title">
              {{ $t('locations.table.edit', {name: $t('locations.table.realArea')}) }}
            </div>
            <v-text-field
                v-model="props.item.area" placeholder=" "
                :rules="dynamicRules(['required','thanZero','fraction'])"
                single-line autofocus dense outlined
                type="number"
            />
          </template>
        </v-edit-dialog>
      </template>
      <template v-slot:item.planArea="props">
        <v-edit-dialog
            :return-value.sync="props.item.planArea"
            :cancel-text="$t('locations.dialog.cancel')"
            :save-text="$t('locations.dialog.save')"
            @save="save" large persistent
        >
          <div>{{ props.item.planArea }}
            <v-icon small class="ml-2">mdi-pencil</v-icon>
          </div>
          <template v-slot:input>
            <div class="mt-4 title">
              {{ $t('locations.table.edit', {name: $t('locations.table.planArea')}) }}
            </div>
            <v-text-field
                v-model="props.item.planArea" placeholder=" "
                :rules="dynamicRules(['required','thanZero','fraction'])"
                single-line autofocus dense outlined
                type="number"
            />
          </template>
        </v-edit-dialog>
      </template>
      <template v-slot:top>
        <v-dialog v-model="dialogAddLocations" max-width="750px" persistent scrollable>
          <template v-slot:activator="{ on }">
            <v-row>
              <v-btn
                  v-if="hasWriter || selection" v-on="on"
                  class="ml-6 mr-4" color="primary">
                {{ $t('cropCycle.fields.locations') }}
              </v-btn>
              <v-btn @click="dialogMapShow()" color="primary">
                <v-icon>mdi-map-marker-multiple</v-icon>
              </v-btn>
              <v-spacer/>
              <v-text-field
                  :hide-details="true" v-model="search"
                  :label="$t('cropCycle.table.search')" class="search elevation-0 mr-3"
                  clearable dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
              />
            </v-row>
          </template>
          <v-card>
            <v-card-title small>
              <v-icon class="mr-2">mdi-plus-box</v-icon>
              <span class="mr-10">{{ $t('cropCycle.fields.locations') }} </span>
            </v-card-title>
            <v-divider class="pb-4"/>
            <v-card-text class="pb-0">
              <v-form ref="form" v-model="valid">
                <v-row justify="space-between">
                  <v-col>
                    <v-autocomplete
                        :label="$t('cropCycle.fields.locations')"
                        v-model="locationSelected" :rules="rules"
                        :items="notSelectedElements" :multiple="multiple"
                        :item-text="itemText" :item-value="itemValue"
                        class="mt-2" placeholder=" " small-chips
                        return-object outlined chips deletable-chips
                    />
                    <v-spacer/>
                    <v-btn color="primary" @click="includeAll">
                      {{ $t('general.text.selectAll') }}
                    </v-btn>
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>
            <v-divider/>
            <v-card-actions class="card-action">
              <v-spacer/>
              <v-btn class="mr-2" color="grey" outlined small tile
                     @click="dialogAddLocations = false">
                {{ $t('crops.dialog.cancel') }}
              </v-btn>
              <v-btn :disabled="!valid" @click="saveSelected" class="px-5" color="primary" small tile>
                {{ $t('crops.dialog.save') }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </template>
    </v-data-table>
    <!--dialog map for selection-->
    <v-row justify="center">
      <v-dialog v-model="showDialogMap" heigth="100%" persistent>
        <v-card class="mx-auto">
          <v-card-title small>
            <v-icon class="mr-2">mdi-vector-polygon</v-icon>
            <span class="mr-10">
              {{ $t('cropCycle.dialog.titleMap') }}
            </span>
          </v-card-title>
          <v-divider/>
          <v-card-text class="pa-0">
            <maps
                ref="mapLocations"
                :draw="true" :geocoder="true"
                :style="{minHeight: dialogMapHeight}"
                :controls="{trash: true, polygon: true}"
                @load="loadMapComplete"
                @onClickLayer="layerSelected"
            />
          </v-card-text>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="dialogMapClose">
              {{ $t(view ? 'general.dialog.close' : 'cropCycle.dialog.cancel') }}
            </v-btn>
            <v-btn v-if="!view" class="px-5" color="primary" small tile @click="setDataLocationsCycleModal">
              {{ $t('cropCycle.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </fragment>
</template>

<script>
import {mapGetters} from 'vuex';
import * as turf from '@turf/turf';
import Maps from '@/components/Map';

export default {
  name: 'SelectionMap',
  components: {Maps},
  model: {prop: 'value', event: 'input'},
  props: {
    value: {
      type: [Array, Object],
      default: null
    },
    items: {
      type: Array,
      default: () => []
    },
    rules: {
      type: Array,
      default: () => []
    },
    readonly: {
      type: Boolean,
      default: false
    },
    view: {
      type: Boolean,
      default: false
    },
    appointment: {
      type: Boolean,
      default: false
    },
    projectTask: {
      type: Boolean,
      default: false
    },
    multiple: {
      type: Boolean,
      default: false
    },
    itemValue: {
      type: String,
      default: null
    },
    itemText: {
      type: String,
      default: null
    },
    selection: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      list: [],
      search: '',
      valid: false,
      firstLoad: true,
      showDialogMap: false,
      locationSelected: [],
      dialogAddLocations: false,
      hasWriter: this.$route.meta.hasWriter,
      dataLayer: {type: 'FeatureCollection', features: []},
    };
  },
  methods: {
    save() {
      this.$emit('startAutoCalculate');
    },
    includeAll() {
      (this.projectTask || this.appointment) ?
          this.selectedElements = this.items.map((item) => {
            const pick = this.selectedElements
                .find((f) => f.location.id === (this.appointment ? item.location.id : item.id));
            if (!pick) {
              if (this.appointment) {
                return {location: item.location, area: item.location.area};
              }
              return {location: item, planArea: item.area, progress: 0};
            }
            return pick;
          }) :
          this.selectedElements = [...this.items];
      this.closeDialog();
    },
    saveSelected() {
      if (!this.projectTask && !this.appointment) {
        this.selectedElements = [...this.selectedElements, ...this.locationSelected];
      } else {
        this.appointment ?
            this.selectedElements =
                [...this.selectedElements, ...this.locationSelected.map((m) => ({
                  location: m.location, area: m.location.area
                }))] :
            this.selectedElements =
                [...this.selectedElements, ...this.locationSelected.map((m) => ({
                  location: m, planArea: m.area, progress: 0
                }))];
      }
      this.closeDialog();
    },
    closeDialog() {
      this.locationSelected = [];
      this.dialogAddLocations = false;
    },
    deleteLocation(item) {
      this.selectedElements = (this.projectTask || this.appointment) ?
          this.selectedElements.filter((f) => f.location.id !== item.location.id) :
          this.selectedElements.filter((f) => f.id !== item.id);
    },
    dialogMapClose() {
      this.showDialogMap = false;
      this.$refs.mapLocations.deleteAllDrawTool();
    },
    dialogMapShow() {
      if (!this.firstLoad) {
        this.loadLocations();
      }
      this.showDialogMap = true;
    },
    loadLocations() {
      this.dataLayer.features.map((locationItem) => {
        const data = this.selectedElements.find((f) =>
            ((this.projectTask || this.appointment) ? f.location.id : f.id) === locationItem.properties.idLocation);
        if (data) {
          locationItem.properties.selected = 'true';
        } else {
          locationItem.properties.selected = 'false';
        }
      });
      this.$refs.mapLocations.map.getSource('LocationsSource').setData(this.dataLayer);
    },
    loadMapComplete() {
      this.dataLayer = {type: 'FeatureCollection', features: []};
      this.items.forEach((l) => {
        if (this.appointment) {
          const location = JSON.parse(l.location.location).features[0];
          location.properties.idLocation = l.location.id;
          this.dataLayer.features.push(location);
        } else {
          const location = JSON.parse(l.location).features[0];
          location.properties.idLocation = l.id;
          this.dataLayer.features.push(location);
        }
      });
      this.$refs.mapLocations.map.getSource('LocationsSource').setData(this.dataLayer);
      this.$refs.mapLocations.onClickLayerAction();
      this.$refs.mapLocations.map.resize();

      this.loadLocations();
      this.firstLoad = false;
    },
    layerSelected(layer) {
      if (!this.view) {
        const data = this.dataLayer.features.find((f) => f.properties.idLocation === layer.properties.idLocation);
        data.properties.selected = data.properties.selected === 'true' ? 'false' : 'true';
        this.$refs.mapLocations.map.getSource('LocationsSource').setData(this.dataLayer);
      }
    },
    setDataLocationsCycleModal() {
      this.list = [];
      const drawPolygon = JSON.parse(this.$refs.mapLocations.getLocationsDrawn());
      this.dataLayer.features.forEach((l) => {
        if (l.properties.selected === 'true') {
          const selected = this.items
              .find((e) => (this.appointment ? e.location.id : e.id) === l.properties.idLocation);
          if (selected) {
            this.setLocation(selected);
          }
        } else if (drawPolygon.features.length > 0) {
          for (const draw of drawPolygon.features) {
            let isIn = false;
            if (l.geometry.type === 'GeometryCollection') {
              for (const collection of l.geometry.geometries) {
                isIn = turf.booleanContains(draw, collection);
                if (isIn) {
                  break;
                }
              }
            } else if (l.geometry.type === 'MultiPolygon') {
              for (const collection of l.geometry.coordinates) {
                isIn = turf.booleanContains(draw, turf.polygon(collection));
                if (isIn) {
                  break;
                }
              }
            } else {
              isIn = turf.booleanContains(draw, l);
            }
            if (isIn) {
              const selected = this.items
                  .find((e) => (this.appointment ? e.location.id : e.id) === l.properties.idLocation);
              this.setLocation(selected);
              break;
            }
          }
        }
      });
      this.selectedElements = this.list;
      this.showDialogMap = false;
      this.$refs.mapLocations.deleteAllDrawTool();
    },
    setLocation(selected) {
      if (this.projectTask || this.appointment) {
        const pick = this.selectedElements.find((f) => f.location.id === selected.id);
        if (!pick) {
          this.projectTask ?
              this.list.push({location: selected, planArea: selected.area, progress: 0}) :
              this.list.push({location: selected.location, area: selected.location.area});
        } else {
          this.list.push(pick);
        }
      } else {
        this.list.push(selected);
      }
    }
  },
  computed: {
    ...mapGetters({
      dynamicRules: 'general/dynamicRules',
    }),
    dialogMapHeight: () => (window.innerHeight - 250) + 'px',
    notSelectedElements() {
      return this.items.filter((item) => {
        if (!this.selectedElements
            .find((f) => ((this.projectTask || this.appointment) ? f.location.id : f.id) ===
                (this.appointment ? item.location.id : item.id))) {
          return item;
        }
      });
    },
    selectedElements: {
      get() {
        if (!this.value) {
          return [];
        }
        return this.value;
      },
      set(data) {
        this.$emit('input', data);
      }
    },
    headers() {
      if (this.projectTask || this.appointment) {
        const head = [
          {text: this.$t('locations.table.name'), align: 'left', value: 'location.name'},
          {text: this.$t('locations.table.farmCode'), value: 'location.farm.code'},
          {text: this.$t('locations.table.zoneCode'), value: 'location.zoneCode'},
          {text: this.$t('locations.table.fieldCode'), value: 'location.fieldCode'},
          {text: this.$t('locations.table.area') + ' (ha)', value: 'location.area'}
        ];
        if (this.projectTask) {
          head.push({text: this.$t('locations.table.planArea') + ' (ha)', value: 'planArea'});
          head.push({text: this.$t('locations.table.progress') + ' %', value: 'progress'});
        } else {
          head.push({text: this.$t('locations.table.realArea') + ' (ha)', value: 'realArea'});
        }
        head.push({text: '', value: 'location.action', sortable: false, align: 'center px-0', width: 120});
        return head;
      }
      return [
        {text: this.$t('locations.table.name'), align: 'left', value: 'name'},
        {text: this.$t('locations.table.farmCode'), value: 'farm.code'},
        {text: this.$t('locations.table.zoneCode'), value: 'zoneCode'},
        {text: this.$t('locations.table.fieldCode'), value: 'fieldCode'},
        {text: this.$t('locations.table.area') + ' (ha)', value: 'area'},
        {text: '', value: 'action', sortable: false, align: 'center px-0', width: 120},
      ];
    }
  }
};
</script>