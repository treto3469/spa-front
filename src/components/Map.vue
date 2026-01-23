<template>
  <div v-once :id="container" ref="container" class="baseMap"/>
</template>

<script>
import * as turf from '@turf/turf';
import * as mapboxGl from 'mapbox-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import * as mapboxGlGeocoder from '@mapbox/mapbox-gl-geocoder';
import * as StaticMode from '@mapbox/mapbox-gl-draw-static-mode';
import {mapGetters} from 'vuex';

export default {
  name: 'Maps',
  props: {
    container: {
      type: [String, HTMLElement],
      default() {
        return `map-${('' + Math.random()).split('.')[1]}`;
      }
    },
    geocoder: {
      type: Boolean,
      default: false
    },
    draw: {
      type: Boolean,
      default: false
    },
    controls: {
      type: Object,
      default: () => ({
        polygon: true,
        trash: true
      })
    }
  },
  data() {
    return {
      map: null,
      drawTool: null,
      mapStyle: 'mapbox://styles/solinftec-dev/cjasfb7cpj6qo2rn0u09jl604', // your map style
      accessToken: process.env.VUE_APP_MAPBOX_KEY, // your access token. Needed if you using Mapbox maps
    };
  },
  provide() {
    const self = this;
    return {
      get mapbox() {
        return self.mapbox;
      },
      get map() {
        return self.map;
      },
      get actions() {
        return self.actions;
      }
    };
  },
  mounted() {
    // eslint-disable-next-line no-import-assign
    mapboxGl.accessToken = this.accessToken;
    this.map = new mapboxGl.Map({
      container: this.container,
      style: this.mapStyle,
      center: [
        this.farmSelected.longitude,
        this.farmSelected.latitude,
      ],
      zoom: 14,
      attributionControl: false
    });
    if (this.geocoder) {
      this.map.addControl(
          new mapboxGlGeocoder({
            accessToken: mapboxGl.accessToken,
            makers: false,
            mapboxgl: mapboxGl
          })
      );
    }
    this.map.on('load', () => {
      this.map.addSource('LocationsSource', {type: 'geojson', data: {type: 'FeatureCollection', features: []}});
      [
        {
          id: 'raster-satellite-streets',
          source: {
            type: 'raster',
            tiles: ['https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/{z}/{x}/{y}?access_token=' +
            'pk.eyJ1Ijoic29saW5mdGVjLWRldiIsImEiOiJjamFsMnQ3M3QycTA2MzNtaGt1cXM5bzVhIn0.9UYkKQajPKWdMHPCge17Cw'],
            tileSize: 512
          },
          type: 'raster', layout: {visibility: 'none'}
        },
        {
          id: 'LocationsLayer', type: 'fill', source: 'LocationsSource', sourceLayer: 'layer',
          paint: {'fill-color': 'rgb(252,243,248)', 'fill-outline-color': 'rgb(22,22,22)', 'fill-opacity': 0.75}
        },
        {
          id: 'LocationsNamesLayer', type: 'symbol', source: 'LocationsSource', sourceLayer: 'layer', layout: {
            'symbol-placement': 'point',
            'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
            'text-size': ['interpolate', ['linear'], ['zoom'], 6, 2, 12, 8, 18, 24],
            'text-field': ['format', ['upcase', ['get', 'descTalhao']], {'font-scale': .9}]
          }
        },
        {
          id: 'LocationsWithout_use', type: 'fill', source: 'LocationsSource',
          filter: ['in', 'state', ''], sourceLayer: 'layer',
          paint: {'fill-color': 'rgba(71,255,0,0.49)', 'fill-outline-color': 'rgb(22,22,22)', 'fill-opacity': 0.75}
        },
        {
          id: 'LocationsSelectedLayers', type: 'fill', source: 'LocationsSource',
          filter: ['==', 'selected', 'true'], sourceLayer: 'layer',
          paint: {'fill-color': 'rgba(206,222,255,0.9)', 'fill-outline-color': 'rgb(22,22,22)', 'fill-opacity': 0.75}
        }
      ].forEach((l) => this.map.addLayer(l));
      this.$emit('load');
    });
    if (this.draw) {
      // CONTROLS
      // {point: true, line_string: true, polygon: true, trash: true, combine_features: true, uncombine_features: true}
      const modes = MapboxDraw.modes;
      modes.static = StaticMode;
      this.map.addControl(this.drawTool = new MapboxDraw({
        displayControlsDefault: false,
        controls: this.controls,
        modes
      }), 'top-right');
      document.getElementsByClassName('mapbox-gl-draw_trash')[0]
          .addEventListener('click', () => {
            this.analysisPointFlag = false;
            this.drawTool.changeMode('simple_select');
          }, false);
    }
    this.map.on('draw.create', (e) => this.$emit('onCrateEvent', e));
    this.map.on('draw.update', (e) => this.$emit('onUpdateEvent', e));
    this.map.on('draw.delete', (e) => this.$emit('onDeleteEvent', e));
    this.map.on('draw.modechange', (e) => this.onModeDrawSelect(e));
  },
  methods: {
    zoomToFitBounds(features, padding) {
      this.map.fitBounds(turf.bbox(features), {padding});
    },
    onClickLayerAction(layer = 'LocationsLayer', options = '') {
      options === '' ?
          this.map.on('click', layer, (e) => {
            this.$emit('onClickLayer', e.features[0]);
          }) :
          this.map.on('click', layer, (e) => this.$emit(('onClickLayer' + options), e.features[0]));
    },
    async addGeoJsonToDraw(geojson, view = false) {
      await this.drawTool;
      this.drawTool.add(geojson);
    },
    onModeDrawSelect(event) {
      this.$emit('selectedDrawControl', event.mode);
      if (event.mode === 'draw_point') {
        this.analysisPointFlag = true;
      } else if (this.analysisPointFlag && event.mode !== 'simple_select') {
        this.analysisPointFlag = false;
      } else if (this.analysisPointFlag) {
        this.drawTool.changeMode('draw_point');
      }
    },
    getLocationsDrawn() {
      const geoJson = this.drawTool.getAll();
      geoJson.features = geoJson.features.filter((f) => f.geometry.coordinates.length !== 0);
      return JSON.stringify(geoJson);
    },
    deleteAllDrawTool() {
      this.drawTool.deleteAll();
    },
  },
  computed: {
    ...mapGetters({
      globalConfig: 'general/globalConfig',
      mapConfig: 'general/mapConfig',
      farmSelected: 'login/farmSelected'
    })
  }
};
</script>

<style lang="scss">
.baseMap {
  width: 100%;
  min-height: calc(100vh - 100px);

  .mapboxgl-control-container {
    .mapboxgl-ctrl-bottom-left {
      .mapboxgl-ctrl > .mapboxgl-ctrl-logo {
        display: none;
      }
    }
  }
}

.mapControlsDisabled {
  .mapboxgl-control-container {
    .mapboxgl-ctrl-group.mapboxgl-ctrl:last-child {
      display: none;
    }
  }
}

.mapControlsPolygonDisabled {
  .mapbox-gl-draw_ctrl-draw-btn.mapbox-gl-draw_polygon {
    display: none;
  }
}
</style>
