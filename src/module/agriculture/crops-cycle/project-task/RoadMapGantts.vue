<template>
  <fragment>
    <v-toolbar>
      <v-btn v-if="hasWriter" :disabled="cycleSelected.project.id === ''" color="primary" small
             @click="$store.commit('projectsTask/addOrEdit')">
        <v-icon>mdi-plus</v-icon>
        {{ $t('projectsTask.table.new', {name: $t('projectsTask.table.title')}) }}
      </v-btn>
      <v-spacer/>
      <v-btn-toggle
          v-model="taskView"
          dense mandatory class="mr-2"
          @change="onChangeView"
      >
        <v-btn>
          <v-icon color="green">mdi-chart-timeline</v-icon>
        </v-btn>
        <v-btn>
          <v-icon color="primary">mdi-calendar</v-icon>
        </v-btn>
      </v-btn-toggle>
      <v-select
          v-model="timeSelected" :hide-details="true"
          :items="time" :disabled="taskView === 1"
          :persistent-hint="false" class="select-range-time"
      />
    </v-toolbar>
    <v-divider/>
    <v-sheet v-if="tasks.length === 0" class="px-3 pt-3 pb-3 elevation-3" color="grey lighten-4">
      <v-skeleton-loader class="mx-auto" type="card/"/>
    </v-sheet>
    <gantt-elastic
        v-else-if="taskView === 0" :options="optionsTime" :tasks="tasks"
        :timeSelected="timeSelected" @taskList-task-click="onClickGantt"
    />
    <road-map-calendar v-else-if="taskView === 1" :timeSelected="timeSelected"/>
    <!--menu actions-->
    <menu-actions :gantt-menu="menuActionData"/>
    <!--project task modals-->
    <project-tasks-modals/>
    <!--component appointment-->
    <appointment/>
  </fragment>
</template>

<script>
import {mapGetters} from 'vuex';
import GanttElastic from 'gantt-elastic';
import Appointment from '@/module/agriculture/crops-cycle/appointment/Appointment';
import RoadMapCalendar from '@/module/agriculture/crops-cycle/project-task/RoadMapCalendar';
import ProjectTasksModals from '@/module/agriculture/crops-cycle/project-task/ProjectTasksModals';
import MenuActions from './MenuActions';

export default {
  name: 'RoadMapGantts',
  components: {
    MenuActions,
    RoadMapCalendar,
    ProjectTasksModals,
    'gantt-elastic': GanttElastic,
    Appointment
  },
  data() {
    return {
      taskView: 0,
      menuActionData: {},
      timeSelected: 'week',
      hasWriter: this.$route.meta.hasWriter
    };
  },
  methods: {
    onClickGantt(data) {
      this.menuActionData = data;
    },
    onChangeView() {
      if (this.taskView === 1) {
        this.timeSelected = 'month';
      } else {
        this.timeSelected = 'week';
      }
    }
  },
  computed: {
    ...mapGetters({
      cropCycleList: 'cropCycle/cropCycleList',
      cycleSelected: 'projectsTask/cycleSelected',
      options: 'projectsTask/options',
      tasks: 'projectsTask/tasks',
      time: 'projectsTask/time',
    }),
    optionsTime() {
      let timeScale = 60 * 1000;
      if (this.timeSelected === 'week') {
        timeScale *= 7;
      } else if (this.timeSelected === 'month') {
        timeScale *= 30;
      }
      return {...this.options, times: {stepDuration: this.timeSelected, timeScale}};
    }
  }
};
</script>

<style lang="scss">
.gantt-elastic {
  .gantt-elastic__main-view {
    min-height: 400px;

    .gantt-elastic__chart-row-text {
      background: #52dc8c !important;
    }
  }
}

.pointer {
  cursor: pointer;
}

.pointer-cell {
  cursor: cell;
}

.pointer-not {
  cursor: not-allowed;
}

.select-cycle {
  max-width: 300px;
  font-weight: 500;
  font-size: 22px;

  .v-input__control {
    background-color: white;

    .v-select__slot {
      height: 50px;
      border-top: solid rgba(0, 0, 0, .42) 1px;
      border-left: solid rgba(0, 0, 0, .42) 1px;
      border-right: solid rgba(0, 0, 0, .42) 1px;

      .v-select__selections {
        .v-select__selection.v-select__selection--comma {
          padding-left: 9px;
        }
      }

      .v-input__append-inner {
        border-left: solid rgba(0, 0, 0, .42) 1px;

        .v-input__icon.v-input__icon--append {
          height: 40px;
          width: 30px;
        }
      }
    }
  }
}

.select-range-time {
  max-width: 140px;

  .v-select__slot {
    border-top: solid rgba(0, 0, 0, .42) 1px;
    border-left: solid rgba(0, 0, 0, .42) 1px;
    border-right: solid rgba(0, 0, 0, .42) 1px;

    .v-select__selections {
      .v-select__selection.v-select__selection--comma {
        padding-left: 9px;
        padding-right: 6px;
      }
    }

    .v-input__append-inner {
      border-left: solid rgba(0, 0, 0, .42) 1px;
    }
  }
}
</style>
