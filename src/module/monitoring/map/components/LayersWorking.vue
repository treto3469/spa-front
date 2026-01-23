<template>
  <fragment>
    <!--floating menu-->
    <v-btn class="mx-2 toggle-layers" color="grey darken-2" fab @click="toggleLayer = !toggleLayer">
      <v-icon color="white" v-if="toggleLayer">mdi-close</v-icon>
      <v-icon color="white" v-else>mdi-layers</v-icon>
    </v-btn>
    <!--expansion panels for the crops and views-->
    <v-row align="center" justify="center">
      <v-expand-transition>
        <v-sheet class="toggle-layers-sheet" v-if="toggleLayer">
          <v-list rounded dense class="mt-n3">
            <v-list-group color="primary" :value="true" v-if="cropCycleList.length > 1">
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title>
                    {{ $t('monitoring.text.cropCycle') }}
                  </v-list-item-title>
                </v-list-item-content>
              </template>
              <v-list-item-group color="primary" mandatory v-model="listCropCycleRef">
                <v-list-item v-for="(item, i) in cropCycleList" :key="i" @click="changeCropCycle(item)">
                  <v-list-item-content>
                    <v-list-item-title v-text="item.title"/>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list-group>
            <v-divider v-if="cropCycleList.length > 1"/>
            <v-list-group color="primary" :value="true">
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title>
                    {{ $t('monitoring.text.general') }}
                  </v-list-item-title>
                </v-list-item-content>
              </template>
              <v-list-item-group color="primary" mandatory v-model="listRef">
                <v-list-item v-for="(item, i) in items" :key="i" @click="changeNav(item)">
                  <v-list-item-icon>
                    <v-icon v-text="item.icon"/>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title v-text="item.text"/>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list-group>
            <v-divider v-if="type === 'task'"/>
            <v-list-group color="primary" v-if="type === 'task'">
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title>
                    {{ $t('monitoring.text.filterTask') }}
                  </v-list-item-title>
                </v-list-item-content>
              </template>
              <v-list-item>
                <v-list-item-content>
                  <v-autocomplete
                      :items="taskOrganised" v-model="filterTask"
                      item-text="title" :label="$t('monitoring.text.search')"
                      prepend-inner-icon="mdi-layers-search"
                      multiple return-object single-line clearable
                      outlined dense @change="$emit('changeFilter', $event)"
                  />
                </v-list-item-content>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-sheet>
      </v-expand-transition>
    </v-row>
    <!--content tables-->
    <v-row align="center" justify="center">
      <v-expand-transition>
        <v-sheet v-if="sheet" class="text-center monitor-sheet">
          <v-btn class="mt-6 mr-5 float-right" color="grey" fab @click="$emit('changeSheet', !sheet)">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <variety-content v-if="type === 'crop'" :content="content"/>
          <task-content v-if="type === 'task'" :content="content" :filter="filterTask"
                        @showDataTimeLine="$emit('showDataTimeLine', $event)"/>
          <disease-plague-content v-if="type === 'bug'" :content="content"/>
          <phenological-content v-if="type === 'phenological'" :content="content"/>
        </v-sheet>
      </v-expand-transition>
    </v-row>
  </fragment>
</template>

<script>
import * as _ from 'lodash';
import {mapGetters} from 'vuex';
import TaskContent from '@/module/monitoring/map/components/TaskContent';
import VarietyContent from '@/module/monitoring/map/components/VarietyContent';
import PhenologicalContent from '@/module/monitoring/map/components/PhenologicalContent';
import DiseasePlagueContent from '@/module/monitoring/map/components/DiseasePlagueContent';

export default {
  name: 'LayersWorking',
  props: {
    sheet: {
      type: Boolean,
      default: false
    },
    content: {
      type: Object,
      default: null
    },
  },
  components: {
    TaskContent,
    VarietyContent,
    PhenologicalContent,
    DiseasePlagueContent
  },
  data() {
    return {
      type: 'crop',
      listRef: 0,
      listCropCycleRef: 0,
      showDrawer: false,
      toggleLayer: false,
      dataTimeLine: null,
      filterTask: []
    };
  },
  methods: {
    changeNav(item) {
      this.type = item.type;
      this.$emit('onChangeNav', item.type);
    },
    changeCropCycle(item) {
      this.$emit('onChangeCropCycle', item);
    },
  },
  computed: {
    ...mapGetters({
      projectTaskList: 'projectsTask/projectTaskListAll',
      cropCycleList: 'cropCycle/cropCycleList',
    }),
    items() {
      return [
        {text: this.$t('crops.table.title'), icon: 'mdi-barley', type: 'crop'},
        {text: this.$t('projectsTask.table.title'), icon: 'mdi-format-list-checks', type: 'task'},
        {text: this.$t('phenologicalEvolution.table.title'), icon: 'mdi-sprout', type: 'phenological'},
        {text: this.$t('sideNav.vegetableHealth'), icon: 'mdi-bug', type: 'bug'}
      ];
    },
    taskOrganised() {
      const {Open, Working, Closed, Canceled} = _.groupBy(this.projectTaskList, 'taskStatus');
      let result = [];

      if (Working) {
        result = [{header: this.$t('notify.taskStatus.Working')}, ...Working, {divider: true}];
      }
      if (Open) {
        result = [...result, {header: this.$t('notify.taskStatus.Open')}, ...Open, {divider: true}];
      }
      if (Closed) {
        result = [...result, {header: this.$t('notify.taskStatus.Closed')}, ...Closed, {divider: true}];
      }
      if (Canceled) {
        result = [...result, {header: this.$t('notify.taskStatus.Canceled')}, ...Canceled];
      }
      return result;
    }
  }
};
</script>

<style scoped>
.toggle-layers {
  position: absolute;
  top: 10px;
  left: 10px;
}

.toggle-layers-sheet {
  position: absolute;
  top: 80px;
  left: 10px;
  min-width: 330px;
  max-width: 330px;
}

.monitor-sheet {
  position: absolute;
  bottom: 5px
}
</style>