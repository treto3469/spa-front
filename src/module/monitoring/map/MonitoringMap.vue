<template>
  <v-card class="ma-2 overflow-hidden">
    <maps
        v-if="loaded"
        ref="mapMonitor"
        :geocoder="true"
        @load="loadMapComplete"
        @onClickLayer="layerSelected"
    />
    <div class="legend-data">
      <v-list v-if="navBottom === 'crop'" dense disabled subheader>
        <v-subheader class="d-flex justify-center">{{ $t('general.text.legend') }}</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in legendsCrop" :key="i">
            <v-list-item-icon>
              <v-icon :color="item.color.slice(0,7)" v-text="'mdi-square'"/>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="`${item.crop.cropName} ${item.name}`"/>
            </v-list-item-content>
          </v-list-item>
          <v-divider/>
          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-format-align-justify mdi-rotate-315</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="$t('cropCycle.fields.resistant')"/>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
      <v-list v-if="navBottom === 'task'" dense disabled subheader>
        <v-subheader class="d-flex justify-center">{{ $t('general.text.legend') }}</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in legendsTask" :key="i">
            <v-list-item-icon>
              <v-icon :color="item.color" v-text="'mdi-square'"/>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>{{ item.name }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
      <v-list v-if="navBottom === 'bug'" dense disabled subheader>
        <v-subheader class="d-flex justify-center">{{ $t('general.text.legend') }}</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in legendsHealth" :key="i">
            <v-list-item-icon>
              <v-icon :color="item.color">{{ item.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="`${item.name}`"/>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
      <v-list v-if="navBottom === 'phenological'" dense disabled subheader>
        <v-subheader class="d-flex justify-center">{{ $t('general.text.legend') }}</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in legendsTask" :key="i">
            <v-list-item-icon>
              <v-icon :color="item.color" v-text="'mdi-square'"/>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>{{ item.name }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
        <v-divider/>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in legendsPhenological" :key="i">
            <v-list-item-content>
              <v-list-item-title v-text="`${item}`"/>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </div>
    <layers-working
        :sheet="sheet" @changeSheet="(v) => sheet = v"
        :content="content"
        @showDataTimeLine="showDataTimeLine"
        @onChangeNav="onChangeNav"
        @onChangeCropCycle="changeCropCycle"
        @changeFilter="changeFilter"
    />
    <v-speed-dial
        :bottom="true" :left="true"
        :direction="'right'" :transition="'slide-y-transition'"
        v-model="settingsModel" class="nav-data settings"
    >
      <template v-slot:activator>
        <v-btn v-model="settingsModel" color="grey darken-2" dark fab>
          <v-icon v-if="settingsModel">mdi-close</v-icon>
          <v-icon v-else>mdi-tune</v-icon>
        </v-btn>
      </template>
      <v-btn-toggle v-model="toggleSettings" multiple background-color="white">
        <v-btn @click.stop="satelliteMap()" class="d-block">
          <span class="d-block">
            <v-icon class="d-block">mdi-satellite</v-icon>
            satelite
          </span>
        </v-btn>
      </v-btn-toggle>
    </v-speed-dial>
    <time-line :data="dataTimeLine" :drawer="showDrawer"/>
  </v-card>
</template>

<script>
import Maps from '@/components/Map';
import {mapActions, mapGetters} from 'vuex';
import monitoring from '@/module/monitoring/map/mixxin/monitoring';
import TimeLine from '@/module/monitoring/map/components/TimeLine';
import LayersWorking from '@/module/monitoring/map/components/LayersWorking';

export default {
  components: {
    Maps,
    TimeLine,
    LayersWorking,
  },
  mixins: [monitoring],
  data() {
    return {
      layer: {
        id: 'CropVariety',
        source: 'LocationsSource',
        type: 'fill',
        filter: ['==', 'isVariety', true],
        paint: {
          'fill-color': [],
          'fill-opacity': 0.75
        }
      },
      legendsPhenological: [],
      legendsCrop: [],
      storeData: [],
      sheet: false,
      loaded: false,
      showDrawer: false,
      layersModel: false,
      settingsModel: false,
      dataTimeLine: null,
      content: null,
      navBottom: 'crop',
      toggleSettings: [],
      showNav: false,
      cropCycleSelected: {},
      dataLayer: {type: 'FeatureCollection', features: []}
    };
  },
  created() {
    this.showLoading();
    Promise.all([
      this.fetchListCropCycle(),
      this.fetchListLocations(),
      this.fetchListProjectTasks(),
      this.fetchListPhenologicalEvolution()
    ]).then(() => {
      this.hideLoading();
      this.loaded = true;
    });
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCropCycle: 'cropCycle/fetchListCropCycle',
      fetchListLocations: 'locations/fetchListLocations',
      fetchListProjectTasks: 'projectsTask/fetchListProjectTasks',
      fetchListPhenologicalEvolution: 'phenologicalEvolution/fetchListPhenologicalEvolution'
    }),
    layerSelected(layer) {
      this.content = {
        properties: layer.properties,
        data: this.storeData.find((f) => f.id === layer.properties.idLocation)
      };
      if (!this.sheet) {
        this.sheet = !this.sheet;
      }
    },
    changeCropCycle(item) {
      this.cropCycleSelected = item;
      this.onChangeNav('crop');
      this.loadCropCycleSelected();
    },
    satelliteMap() {
      const {visibility} = this.$refs.mapMonitor.map.getLayer('raster-satellite-streets');
      this.$refs.mapMonitor.map
          .setLayoutProperty('raster-satellite-streets', 'visibility', visibility === 'none' ? 'visible' : 'none');
    }
  },
  computed: {
    ...mapGetters({
      projectTaskList: 'projectsTask/projectTaskListAll',
      locationsList: 'locations/locationsList',
      cropCycleList: 'cropCycle/cropCycleList',
      phenologicalEvolutionList: 'phenologicalEvolution/phenologicalEvolutionList'
    }),
    legendsTask() {
      return [
        {name: this.$t('notify.timeTaskStatus.InTime'), color: '#4CAF50'},
        {name: this.$t('notify.timeTaskStatus.Warning'), color: '#E8E800'},
        {name: this.$t('notify.timeTaskStatus.Delayed'), color: '#e83b36'}
      ];
    },
    legendsHealth() {
      return [
        {name: this.$t('plague.table.title'), icon: 'mdi-ladybug', color: '#4CAF50'},
        {name: this.$t('disease.table.title'), icon: 'mdi-bacteria', color: '#2497d3'}
      ];
    },
  },
};
</script>

<style lang="scss" scoped>
.nav-data {
  position: absolute;
  z-index: 3;

  .v-list {
    position: relative;
    left: 70px;
  }
}

.settings {
  left: 20px;
}

.legend-data {
  background: white;
  position: absolute;
  bottom: 5px;
  right: 10px;
  text-align: left;
  min-width: 150px;
  max-height: 500px;
  overflow-y: auto;

  .v-subheader {
    font-size: 1.75rem;
  }

  .v-list-item__icon {
    margin-right: 15px;
  }
}
</style>
