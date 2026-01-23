<template>
  <v-row>
    <v-col cols="12">
      <v-card v-if="!loading" class="elevation-3 mx-3">
        <v-container>
          <v-row>
            <v-col align-self="center" class="pt-0 pb-0 d-flex justify-center" cols="12" md="4">
              <p class="text-md-h1 text-h2 text-center d-flex pt-sm-5">
                {{ data.current.temp }}
                <span class="mt-n4" color="black" style="font-size: 28px;">&#8451;</span>
              </p>
            </v-col>
            <v-col align-self="center" class="pt-0" cols="12" md="8">
              <v-row>
                <v-col class="pb-0" cols="6">
                  <v-row class="text-center">
                    <v-col class="pa-0" cols="6">
                      <v-icon color="yellow lighten-2" x-large>mdi-weather-sunset-up</v-icon>
                      {{ data.current.sunrise | formatDate }}
                    </v-col>
                    <v-col class="pa-0" cols="6">
                      {{ data.current.sunset |formatDate }}
                      <v-icon color="yellow darken-3" x-large>mdi-weather-sunset-down</v-icon>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col align-self="center" class="d-flex" cols="3">
                  <p class="mb-0 d-flex">
                    <v-icon color="yellow lighten-9" class="mt-n1" style="font-size: 40px">
                      mdi-weather-sunny
                    </v-icon>
                    <span class="text-left">
                    {{ data.current.uvi }}
                    <span class="d-block text-caption text-uppercase mt-n2">
                      uv
                    </span>
                  </span>
                  </p>
                </v-col>
                <v-col align-self="center" class="d-flex" cols="3">
                  <p class="mb-0 d-flex">
                    <v-icon color="blue lighten-4" class="mt-n1" style="font-size: 40px">
                      mdi-speedometer
                    </v-icon>
                    <span class="text-left">
                    {{ data.current.pressure }}
                    <span class="d-block text-caption mt-n2">
                      hPa
                    </span>
                  </span>
                  </p>
                </v-col>
              </v-row>
              <v-divider/>
              <v-row justify="space-between">
                <v-col align-self="center" class="d-flex pb-0" cols="4">
                  <p class="mb-0">
                    <v-icon class="mt-n4" color="blue lighten-4" style="font-size: 50px">
                      mdi-water
                    </v-icon>
                    <span class="d-inline-block"> {{ data.current.humidity }}%
                    <span class="d-block text-caption text-right text-capitalize">
                      {{ $t('weather.humidity') }}
                    </span>
                  </span>
                  </p>
                </v-col>
                <v-col align-self="center" class="d-flex pb-0" cols="4">
                  <p class="mb-0 d-flex">
                    <v-icon color="red" style="font-size: 50px">
                      mdi-thermometer
                    </v-icon>
                    <span class="text-left">
                    {{ data.current.dew_point }}
                    <v-icon>mdi-temperature-celsius</v-icon>
                    <span class="d-block text-caption text-capitalize">
                      {{ $t('weather.dew') }}
                    </span>
                  </span>
                  </p>
                </v-col>
                <v-col cols="4">
                  <p class="mb-0 text-center">
                    <v-icon color="indigo  lighten-3" x-large>mdi-weather-windy</v-icon>
                    <span>{{ (data.current.wind_speed * 3.6).toFixed(2) }} km/h
                    <span class="d-block text-caption">{{ $t('weather.winds.' + windsDirection) }}</span>
                  </span>
                  </p>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </v-card>
      <v-sheet v-if="loading" class="pa-3 elevation-3" color="grey lighten-4">
        <v-skeleton-loader class="mx-auto" type="card"/>
      </v-sheet>
    </v-col>
    <v-col cols="12">
      <v-card v-if="!loading" class="elevation-3 mx-3">
        <v-card-title>{{$t('weather.tempByHour')}}</v-card-title>
        <v-divider/>
        <v-card-text>
          <v-row>
            <v-col>
              <charts :options="graphTemp"/>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <v-sheet v-if="loading" class="pa-3 elevation-3" color="grey lighten-4">
        <v-skeleton-loader class="mx-auto" type="card"/>
      </v-sheet>
    </v-col>
    <v-col cols="12">
      <v-card v-if="!loading" class="elevation-3 mx-3">
        <v-card-title>{{ $t('weather.windByHour') }}</v-card-title>
        <v-divider/>
        <v-card-text>
          <v-row>
            <v-col>
              <charts :options="graphWind"/>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <v-sheet v-if="loading" class="pa-3 elevation-3" color="grey lighten-4">
        <v-skeleton-loader class="mx-auto" type="card"/>
      </v-sheet>
    </v-col>
  </v-row>
</template>

<script>
import axios from 'axios';
import moment from 'moment';
import {mapGetters} from 'vuex';
import i18n from '@/plugins/i18n';
import Highcharts from 'highcharts';

export default {
  name: 'Weather',
  data() {
    return {
      loading: true,
      url: 'https://openweathermap.org/data/2.5/onecall?lat=LatCoord&lon=LonCoord&appid=439d4b804bc8187953eb36d2a8c26a02&units=metric',
      data: JSON.parse(localStorage.getItem('weather')),
      windsDirection: '',
      graphTemp: {
        chart: {
          height: '350px'
        },
        title: {
          text: ''
        },
        xAxis: {
          categories: [],
          type: 'datetime',
          offset: 40
        },
        yAxis: {
          max: 20,
          min: 10,
          title: {
            text: i18n.t('weather.temperature')
          }
        },
        plotOptions: {
          line: {
            dataLabels: {
              enabled: true
            },
            enableMouseTracking: false
          }
        },
        credits: {
          enabled: false
        },
        series: [{
          type: 'line',
          name: i18n.t('weather.temperature'),
          data: [],
          color: Highcharts.getOptions().colors[0],
          states: {
            inactive: {
              opacity: 1
            }
          }
        }]
      },
      graphWind: {
        chart: {
          height: '350px'
        },
        title: {
          text: ''
        },
        xAxis: {
          categories: [],
          type: 'datetime',
          offset: 40
        },
        yAxis: {
          max: 20,
          min: 10,
          title: {
            text: i18n.t('weather.windSpeed')
          }
        },
        plotOptions: {
          line: {
            dataLabels: {
              enabled: true
            },
            enableMouseTracking: false
          }
        },
        credits: {
          enabled: false
        },
        series: [{
          type: 'windbarb',
          data: [],
          name: i18n.t('weather.windDirection'),
          color: Highcharts.getOptions().colors[1],
          tooltip: {
            valueSuffix: ' km/h'
          }
        }, {
          type: 'line',
          name: i18n.t('weather.wind') + ' (km/h)',
          data: [],
          color: Highcharts.getOptions().colors[0],
          states: {
            inactive: {
              opacity: 1
            }
          }
        }]
      }
    };
  },
  created() {
    this.url = this.url.replace('LatCoord', this.globalConfig.farmSelected.latitude);
    this.url = this.url.replace('LonCoord', this.globalConfig.farmSelected.longitude);
    axios.get(this.url)
        .then(({data}) => {
          this.data = data;
          const dataTempWind = [];
          const temp = [];
          data.hourly.forEach((h) => {
            const timeStamp = h.dt * 1000;
            if (this.graphTemp.xAxis.categories.length <= 15) {
              const hour = moment(timeStamp).format('HH:mm');
              this.graphTemp.xAxis.categories.push(hour);
              this.graphWind.xAxis.categories.push(hour);
              temp.push(h.temp);
              dataTempWind.push([Number.parseFloat((h.wind_speed * 3.6).toFixed(2)), h.wind_deg]);
            }
          });
          this.graphTemp.yAxis.max = Math.max(...temp);
          this.graphTemp.yAxis.min = Math.min(...temp);
          this.graphTemp.series[0].data = temp;

          const speed = dataTempWind.map((m) => m[0]);
          this.graphWind.yAxis.max = Math.max(...speed);
          this.graphWind.yAxis.min = Math.min(...speed);
          this.graphWind.series[0].data = dataTempWind;
          this.graphWind.series[1].data = speed;
          this.windDirection();
          this.loading = false;
        });
  },
  methods: {
    windDirection() {
      const deg = this.data.current.wind_deg;
      switch (true) {
        case (deg === 0):
          this.windsDirection = 'n';
          break;
        case (deg > 0 && deg < 45):
          this.windsDirection = 'nne';
          break;
        case (deg === 45):
          this.windsDirection = 'ne';
          break;
        case (deg > 45 && deg < 90):
          this.windsDirection = 'ene';
          break;
        case (deg === 90):
          this.windsDirection = 'e';
          break;
        case (deg > 90 && deg < 135):
          this.windsDirection = 'ese';
          break;
        case (deg === 135):
          this.windsDirection = 'se';
          break;
        case (deg > 135 && deg < 180):
          this.windsDirection = 'sse';
          break;
        case (deg === 180):
          this.windsDirection = 's';
          break;
        case (deg > 180 && deg < 225):
          this.windsDirection = 'ssw';
          break;
        case (deg === 225):
          this.windsDirection = 'sw';
          break;
        case (deg > 225 && deg < 270):
          this.windsDirection = 'wsw';
          break;
        case (deg === 270):
          this.windsDirection = 'w';
          break;
        case (deg > 270 && deg < 315):
          this.windsDirection = 'wnw';
          break;
        case (deg === 315):
          this.windsDirection = 'nw';
          break;
        case (deg > 315 && deg < 360):
          this.windsDirection = 'nnw';
          break;
      }
    }
  },
  computed: {
    ...mapGetters({
      globalConfig: 'general/globalConfig',
    })
  }
};
</script>