<template>
  <v-container class="text-left">
    <v-row align="start" justify="start">
      <v-col cols="12">
        <h4 class="mb-2">
          {{ $t('popupContent.monitoring.title') }}
          <span>{{ content.properties.descTalhao }}</span>
        </h4>
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('crops.table.search')" class="search" clearable dense
            full-width prepend-inner-icon="mdi-magnify"
            rounded single-line outlined
        >
          <v-icon>mdi-search</v-icon>
        </v-text-field>
      </v-col>
    </v-row>
    <v-data-table
        :headers="headers"
        :items="getTasksData"
        class="pb-0" :search="search"
        :items-per-page="-1"
        dense fixed-header
        hide-default-footer
        :height="getTasksData.length > 8 ? '300px': ''"
    >
      <template v-slot:item.state="{ item }">
        <span class="font-weight-bold">{{ $t('notify.taskStatus.' + item.taskStatus) }}</span>
      </template>
      <template v-slot:item.time="{ item }" :class="item.timeTaskStatus">
        <span class="font-weight-bold text-center" :class="item.timeTaskStatus">
          {{ $t('notify.timeTaskStatus.' + item.timeTaskStatus) }}
        </span>
      </template>
      <template v-slot:item.line="{ item }">
        <v-icon
            @click="$emit('showDataTimeLine', item)"
            v-if="item.taskAppointmentList.length > 0"
        >
          mdi-timeline-text-outline
        </v-icon>
      </template>
    </v-data-table>
  </v-container>
</template>

<script>
import {mapGetters} from 'vuex';

export default {
  name: 'TaskContent',
  props: {
    content: {
      type: Object,
      default: null
    },
    filter: {
      type: Array,
      default: () => []
    },
  },
  data() {
    return {
      search: ''
    };
  },
  computed: {
    ...mapGetters({
      stateLocationEnum: 'general/stateLocationEnum',
    }),
    getTasksData() {
      return this.content !== null ?
          this.filter.length === 0 ?
              this.content.data.tasks :
              this.content.data.tasks.filter((f) => {
                const i = this.filter.find((s) => s.id === f.id);
                if (i) {
                  return f;
                }
              }) : [];
    },
    headers() {
      return [
        {text: this.$t('popupContent.monitoring.table.title'), align: 'left', value: 'title'},
        {
          text: `${this.$t('popupContent.monitoring.table.areaPlan')} (ha)`,
          align: 'center', width: 125, value: 'planArea'
        },
        {
          text: `${this.$t('popupContent.monitoring.table.areaWorked')} (ha)`,
          align: 'center', width: 130, value: 'realArea'
        },
        {
          text: `${this.$t('popupContent.monitoring.table.progress')} (%)`,
          align: 'center', width: 120, value: 'progress'
        },
        {text: this.$t('notify.text.taskStatus'), align: 'center', value: 'state'},
        {
          text: this.$t('notify.text.timeTaskStatus'),
          align: 'center', width: 100, value: 'time'
        },
        {text: '', value: 'line'},
      ];
    }
  },
  methods: {
    getColor(progress) {
      if (progress < 40) {
        return 'red';
      } else if (progress < 85) {
        return 'orange';
      } else {
        return 'green';
      }
    },
    getStateTranlate(state) {
      return this.stateLocationEnum.find((f) => f.value === state).text.toUpperCase();
    },
  },
};
</script>

<style>
.InTime {
  background-color: #4CAF50;
}

.Warning {
  background-color: #E8E800;
}

.Delayed {
  background-color: #e83b36;
}
</style>
