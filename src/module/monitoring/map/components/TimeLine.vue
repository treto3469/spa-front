<template>
  <v-navigation-drawer v-model="drawerNav" absolute temporary right width="500">
    <v-alert color="primary" text border="bottom" class="elevation-5 mb-0" v-if="data">
      {{ data.title }}
    </v-alert>
    <v-timeline dense v-if="data" class="pr-3">
      <v-slide-x-reverse-transition group hide-on-leave>
        <v-timeline-item
            v-for="item in getTasksData" :key="item.id"
            icon="mdi-message-text-outline" small fill-dot>
          <v-card>
            <v-card-text class="pa-1">
              <v-row justify="center" class="text-center">
                <v-col cols="12" class="py-0">
                  <p class="mb-1">
                    <span class="font-weight-bold">{{ $t('appointment.fields.startDate') }}:</span>
                    {{ item.startDate | formatDate('DD-MM-YYYY') }} /
                    <span class="font-weight-bold">{{ $t('appointment.fields.endDate') }}:</span>
                    {{ item.endDate | formatDate('DD-MM-YYYY') }}
                  </p>
                  <v-divider/>
                </v-col>
                <v-col cols="6" class="py-0">
                  <p class="mb-1">
                    <span class="font-weight-bold">{{ $t('appointment.fields.area') }} (ha):</span>
                    {{ item.area.toFixed(2) }}
                  </p>
                </v-col>
                <v-col cols="6" class="py-0">
                  <p class="mb-1">
                    <span class="font-weight-bold">{{ $t('appointment.fields.duration') }} (hrs):</span>
                    {{ item.duration }}
                  </p>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-timeline-item>
      </v-slide-x-reverse-transition>
    </v-timeline>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'TimeLine',
  props: {
    drawer: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: null
    }
  },
  data: () => ({
    drawerNav: false
  }),
  watch: {
    drawer: 'drawerModel'
  },
  methods: {
    drawerModel() {
      this.drawerNav = !this.drawerNav;
    }
  },
  computed: {
    getTasksData() {
      const list = [];
      if (this.data !== null) {
        this.data.taskAppointmentList.forEach((m) => {
          const location = m.locationList.find((f) => f.location.id === this.data.idLocation);
          if (location) {
            list.push({
              id: m.id,
              title: m.title,
              startDate: m.startDate,
              endDate: m.endDate,
              area: location.area,
              duration: m.duration
            });
          }
        });
      }
      return list;
    }
  }
};
</script>

<style scoped>

</style>
