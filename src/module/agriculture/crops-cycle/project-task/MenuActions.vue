<template>
  <fragment>
    <!--contextual menu-->
    <v-menu
        ref="menuOption"
        v-model="selectedOpen"
        :activator="selectedElement"
        :close-on-content-click="false"
        max-width="200" offset-x
    >
      <v-list dense>
        <v-list-item
            v-if="hasWriter && selectedEvent && selectedEvent.closeTask"
            @click="$store.commit('projectsTask/SET_COMPLETE_TASK', selectedEvent.id)"
        >
          <v-list-item-title class="text-capitalize">
            <v-icon left small>mdi-checkbox-marked-outline</v-icon>
            {{ $t('projectsTask.table.closeTask') }}
          </v-list-item-title>
        </v-list-item>
        <v-list-item
            v-if="hasWriter"
            @click="$store.commit('projectsTask/APPOINTMENT_TASK_GANTT', selectedEvent.id)"
        >
          <v-list-item-title class="text-capitalize">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('projectsTask.table.appointment') }}
          </v-list-item-title>
        </v-list-item>
        <v-list-item
            v-if="hasWriter"
            @click="$store.commit('projectsTask/COPY_TASK_GANTT', selectedEvent.id)"
        >
          <v-list-item-title class="text-capitalize">
            <v-icon left small>mdi-content-copy</v-icon>
            {{ $t('projectsTask.table.copyItem') }}
          </v-list-item-title>
        </v-list-item>
        <v-list-item
            v-if="hasWriter"
            @click="$store.commit('projectsTask/EDIT_TASK_GANTT', selectedEvent.id)"
        >
          <v-list-item-title class="text-capitalize">
            <v-icon left small>mdi-pencil</v-icon>
            {{ $t('projectsTask.table.edit', {name: ''}) }}
          </v-list-item-title>
        </v-list-item>
        <v-list-item v-if="hasWriter" @click="deleteItem(selectedEvent)">
          <v-list-item-title class="text-capitalize">
            <v-icon left small>mdi-delete</v-icon>
            {{ $t('projectsTask.table.delete') }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <!--dialog confirm deleted-->
    <v-dialog v-model="dialog" max-width="450px" persistent scrollable>
      <v-card>
        <v-card-title class="text-h5">
          <v-icon class="mr-2" color="error">mdi-alert</v-icon>
          {{ $t('projectsTask.dialog.title') }}
        </v-card-title>
        <v-divider/>
        <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('projectsTask.dialog.message') }}
        </v-card-text>
        <v-divider/>
        <v-card-actions class="card-action">
          <v-spacer/>
          <v-btn class="mr-2" color="grey" outlined small tile @click="dialog = false">
            {{ $t('projectsTask.dialog.cancel') }}
          </v-btn>
          <v-btn color="green darken-1" outlined small tile @click="deleteItemDialog">
            {{ $t('projectsTask.dialog.accept') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </fragment>
</template>

<script>
import taskMethod from '@/module/agriculture/crops-cycle/project-task/mixxin/taskMethod';
export default {
  name: 'MenuActions',
  mixins: [taskMethod],
  props: {
    ganttMenu: {
      type: Object,
      default: null
    },
    calendarMenu: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      dialog: false,
      selectedOpen: false,
      selectedEvent: null,
      selectedElement: null,
      hasWriter: this.$route.meta.hasWriter,
    };
  },
  watch: {
    ganttMenu: 'launchGantt',
    calendarMenu: 'launchCalendar'
  },
  methods: {
    launchGantt({event, data}) {
      this.showEvent(event, data);
    },
    launchCalendar({nativeEvent, event}) {
      this.showEvent(nativeEvent, event);
    },
    showEvent(action, data) {

      const open = () => {
        this.selectedEvent = data;
        this.selectedElement = action.target;
        setTimeout(() => {
          this.selectedOpen = true;
        }, 10);
      };

      if (this.selectedOpen) {
        this.selectedOpen = false;
        setTimeout(open, 10);
      } else {
        open();
      }

      action.stopPropagation();
    },
  },

};
</script>