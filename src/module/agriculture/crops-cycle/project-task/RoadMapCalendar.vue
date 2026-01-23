<template>
  <v-row class="fill-height">
    <v-col>
      <v-toolbar flat>
        <v-btn outlined class="mr-4" color="grey darken-2" @click="focus = ''">
          {{ $t('projectsTask.table.today') }}
        </v-btn>
        <v-btn fab text small color="grey darken-2" @click="$refs.calendar.prev()">
          <v-icon small> mdi-chevron-left</v-icon>
        </v-btn>
        <v-btn fab text small color="grey darken-2" @click="$refs.calendar.next()">
          <v-icon small> mdi-chevron-right</v-icon>
        </v-btn>
        <v-toolbar-title class="text-uppercase">{{ titleCalendar }}</v-toolbar-title>
      </v-toolbar>
      <v-sheet min-height="680">
        <v-calendar
            id="ganttCalendar"
            ref="calendar" color="primary"
            v-model="focus"
            :events="tasksCalendar"
            :type="timeSelected"
            :event-color="getEventColor"
            @click:event="onClickCalendar"
            @click:more="viewDay"
            @click:date="viewDay"
            @change="updateRange"
        />
        <menu-actions :calendar-menu="menuActionData"/>
      </v-sheet>
    </v-col>
  </v-row>
</template>

<script>
import moment from 'moment';
import {mapGetters} from 'vuex';
import MenuActions from './MenuActions';

export default {
  name: 'RoadMapCalendar',
  components: {MenuActions},
  props: {
    timeSelected: {
      type: String,
      default: 'month'
    }
  },
  data() {
    return {
      focus: '',
      events: [],
      menuActionData: {}
    };
  },
  mounted() {
    this.$refs.calendar.checkChange();
  },
  methods: {
    viewDay() {
      this.$store.commit('projectsTask/addOrEdit');
    },
    setToday() {
      this.focus = '';
    },
    getEventColor(event) {
      return event.color;
    },
    onClickCalendar(data) {
      this.menuActionData = data;
    },
    updateRange({start, end}) {
      this.events = this.tasksCalendar.filter((f) => moment(f.start).isBetween(start.date, end.date));
    }
  },
  computed: {
    ...mapGetters({
      tasksCalendar: 'projectsTask/tasksCalendar',
      cycleSelected: 'projectsTask/cycleSelected'
    }),
    titleCalendar() {
      return moment(this.focus !== '' ? this.focus : new Date()).locale(this.$i18n.locale).format('MMMM YYYY');
    }
  }
};
</script>

<style lang="scss">
#ganttCalendar {
  .v-calendar-weekly__week {
    .v-calendar-weekly__day {
      min-height: 130px;
    }
  }
}
</style>