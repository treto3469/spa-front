<template>
  <div>
    <v-menu
        v-model="menu"
        data-app="true"
        max-width="100%"
        offset-y
        transition="scale-transition"
        v-bind:close-on-content-click="false"
        v-bind:nudge-right="40"
    >
      <template v-slot:activator="{ on }">
        <v-text-field
            v-model="compShow"
            v-on="on" dense outlined
            :rules="rules ? [(v) => (v !== null && v !== ' ') || $t('general.rules.required')] : [true]"
            v-bind:append-icon="options.iconTime"
            v-bind:clearable="options.clearable"
            v-bind:label="label"
            v-bind:prepend-icon="options.icon"
            v-bind:readonly="readonly"
            v-on:click:append="menu=true, activeTab=1"
            v-on:click:clear="menu=false"
        />
      </template>
      <v-tabs v-model="activeTab" class="elevation-2" dark v-bind:color="options.backgroundColor">
        <v-tab v-bind:key="0">
          <v-icon left>mdi-calendar-outline</v-icon>
          {{ options.tabDateTitle }}
        </v-tab>
        <v-tab v-bind:key="1">
          <v-icon left>mdi-calendar-clock</v-icon>
          {{ options.tabTimeTitle }}
        </v-tab>
        <v-tab-item v-bind:key="0">
          <v-card flat style="overflow: auto">
            <v-date-picker
                v-model="modDate"
                no-title
                v-bind:locale="options.locale"
                v-bind:max="formatDateMax()"
                v-bind:min="formatDateMin()"
                v-on:change="closingControl(), emit()"
            />
          </v-card>
        </v-tab-item>
        <v-tab-item v-bind:key="1">
          <v-card flat>
            <v-time-picker
                ref="refTimePicker"
                v-model="modTime"
                format="24hr"
                landscape
                v-bind:color="options.backgroundColor"
                v-bind:disabled="formattedDate === null || formattedDate === '' "
                v-bind:use-seconds="options.useSeconds"
                v-on:change="(menu = false), emit()"
                @click:hour="emit()"
            />
          </v-card>
        </v-tab-item>
      </v-tabs>
    </v-menu>
  </div>
</template>

<script>
import moment from 'moment';

export default {
  model: {prop: 'value', event: 'input'},
  props: {
    value: {
      type: [Number, String],
      default: 0
    },
    label: {
      type: String,
      default: 'Label'
    },
    max: {
      type: [Number, String],
      default: ''
    },
    min: {
      type: [Number, String],
      default: ''
    },
    rules: {
      type: Boolean,
      default: false
    },
    options: {
      type: Object,
      default: () => {
        return {
          tabDateTitle: 'Data',
          tabTimeTitle: 'Hora',
          locale: 'pt-BR',
          format: 'DD/MM/YYYY',
          icon: 'event',
          iconTime: 'av_timer',
          backgroundColor: 'cyan',
          closeOnDateClick: false,
          useSeconds: false,
          clearable: false
        };
      }
    }
  },
  data: () => ({
    modDate: '',
    modTime: '00:00',
    formattedDate: '',
    menu: false,
    readonly: true,
    activeTab: 0
  }),
  computed: {
    compShow: {
      get() {
        const THIS = this;
        const mdf = this.value
            ? (THIS.formattedDate = moment(new Date(this.value)).format(
                this.options.format
            ))
            : '';
        const mt = this.value
            ? (THIS.modTime = moment(new Date(this.value)).format(
                this.options.useSeconds ? 'HH:mm:ss' : 'HH:mm'
            ))
            : '';
        return mdf + ' ' + mt;
      },
      set() {
        const THIS = this;
        THIS.modDate = null;
        THIS.modTime = this.options.useSeconds ? '00:00:00' : '00:00';
        THIS.formattedDate = null;
        this.$emit('input', null);
      }
    }
  },
  watch: {
    // When computed.compShow.formattedDate is changed:
    formattedDate() {
      return this.value
          ? (this.modDate = moment(new Date(this.value)).format('YYYY-MM-DD'))
          : null;
    },
    // Open always on date tab and selected hour
    menu() {
      if (!this.menu) {
        this.activeTab = 0;
        if (this.$refs.refTimePicker) {
          this.$refs.refTimePicker.selectingHour = true;
        }
      }
    }
  },
  methods: {
    emit() {
      this.$emit('input', this.stringToMillisecond(this.modDate, this.modTime));
    },
    stringToMillisecond(date, time) {
      return Date.parse(date + ' ' + time);
    },
    closingControl() {
      if (this.options.closeOnDateClick === true) {
        this.menu = false;
      } else {
        this.activeTab = 1;
      }
    },
    // Change input date to ISO 8601
    formatDateMin() {
      return typeof this.min === 'number' ?
          new Date(this.min).toISOString() :
          this.min;
    }, formatDateMax() {
      return typeof this.max === 'number' ?
          new Date(this.max).toISOString() :
          this.max;
    },
  }
};
// Str to milli
// var d = Date.parse(date);
// milli to date
// this.date = new Date(d);
</script>
