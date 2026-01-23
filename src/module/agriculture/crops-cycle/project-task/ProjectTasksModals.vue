<template>
  <fragment>
    <!--dialog form-->
    <v-dialog v-model="editOrAdd" max-width="900px" persistent scrollable>
      <v-card class="mx-auto">
        <v-card-title small>
          <v-icon v-if="addButton" class="mr-2">mdi-plus-box</v-icon>
          <v-icon v-if="!addButton" class="mr-2">mdi-pencil-box</v-icon>
          <span class="mr-10">
              {{
              addButton ? $t('projectsTask.table.new', {name: $t('projectsTask.table.title')}) :
                  $t('projectsTask.table.edit', {name: $t('projectsTask.table.title')})
            }}
            </span>
        </v-card-title>
        <v-divider/>
        <v-card-text class="pa-0">
        <v-tabs background-color="#f3f3f3" class="elevation-3" color="primary" left v-model="tabs">
          <v-tab>
            <v-icon class="mr-2">mdi-format-list-text</v-icon>
            {{ $t('cropCycle.table.base') }}
          </v-tab>
          <v-tab>
            <v-icon class="mr-2">mdi-clipboard-list</v-icon>
            {{ $t('projectsBill.table.title') }}
          </v-tab>
          <v-tab-item>
            <v-container>
              <v-form ref="form" v-model="valid">
                <v-row justify="start">
                  <v-col class="pb-0" cols="12" md="6">
                    <v-text-field
                        v-model="itemSelected.title" :counter="80"
                        :label="$t('projectsTask.fields.title')" :rules="lengthRules(80)"
                        class="required" dense outlined placeholder=" "
                    />
                    <v-autocomplete
                        v-model="itemSelected.fieldTask"
                        :clearable="true" :hide-selected="true"
                        :items="fieldTaskList" :label="$t('projectsTask.fields.selectedActivities')" class="required"
                        dense item-text="name" outlined placeholder=" " return-object
                    />
                    <v-text-field
                        v-model="itemSelected.planArea" class="required"
                        :rules="dynamicRules(['required', 'thanZero', 'fraction'])"
                        :label="$t('projectsTask.fields.areaWithUnit')" dense
                        outlined placeholder=" " suffix="ha"
                    />
                    <v-menu
                        ref="menu1" v-model="menu1"
                        :close-on-content-click="false" max-width="290px"
                        min-width="290px" offset-y transition="scale-transition">
                      <template v-slot:activator="{ on }">
                        <v-text-field
                            v-on="on"
                            :label="$t('projectsTask.fields.expectedStartDate')" :rules="requireRules"
                            :value="itemSelected.expectedStartDate | formatDate('DD/MM/YYYY')" class="required"
                            dense outlined placeholder=" " readonly required
                        />
                      </template>
                      <v-date-picker
                          v-model="itemSelected.expectedStartDate"
                          :max="itemSelected.expectedEndDate ? itemSelected.expectedEndDate : cycleSelected.project.endDate"
                          :min="cycleSelected.project.startDate"
                          @change="expectedTimeWork()"
                          no-title @input="menu1 = false"
                      />
                    </v-menu>
                    <v-menu
                        ref="menu2" v-model="menu2"
                        :close-on-content-click="false" max-width="290px"
                        min-width="290px" offset-y transition="scale-transition">
                      <template v-slot:activator="{ on }">
                        <v-text-field
                            v-on="on"
                            :label="$t('projectsTask.fields.expectedEndDate')" :rules="requireRules"
                            :value="itemSelected.expectedEndDate | formatDate('DD/MM/YYYY')" class="required"
                            dense outlined placeholder=" " readonly required
                        />
                      </template>
                      <v-date-picker
                          v-model="itemSelected.expectedEndDate"
                          :max="cycleSelected.project.endDate"
                          :min="itemSelected.expectedStartDate"
                          @change="expectedTimeWork()"
                          no-title @input="menu2 = false"
                      />
                    </v-menu>
                  </v-col>
                  <v-col class="pb-0" cols="12" md="6">
                    <v-select
                        v-model="itemSelected.priority" :clearable="true"
                        :hide-selected="true" :items="priorityTaskEnum"
                        :label="$t('projectsTask.fields.priority')" :rules="requireRules"
                        class="required" dense
                        item-text="text" item-value="value"
                        outlined placeholder=" "
                    />
                    <v-text-field
                        v-model="itemSelected.planWorkerCount"
                        :label="$t('projectsTask.fields.planWorkerCount')" :rules="intThanZeroRule"
                        dense outlined placeholder=" " type="number"
                    />
                    <v-autocomplete
                        v-if="sgpa" v-model="itemSelected.operationCode" :clearable="true"
                        :hide-selected="true" :items="allOperations"
                        :label="$t('projectsTask.fields.operationSGPA')" dense
                        item-text="description" item-value="operationCode"
                        outlined
                        placeholder=" " return-object @change="operationSGPA"
                    />
                    <v-text-field
                        v-model="itemSelected.expectedTime"
                        :label="$t('projectsTask.fields.expectedTime')" :rules="dynamicRules(['require','fraction'])"
                        class="required" dense
                        outlined placeholder=" " type="number"
                    />
                    <v-currency
                        v-model="itemSelected.planWorkerCost"
                        :label="$t('projectsTask.fields.planWorkerCost')"
                    />
                  </v-col>
                  <v-col class="pt-0" cols="12">
                    <selection-map
                        v-model="itemSelected.locationList"
                        :items="cycleSelected.locationList"
                        item-text="name" item-value="id"
                        multiple project-task :view="hasAppointment"
                        @startAutoCalculate="autoCalculateAreaTotal"
                    />
                  </v-col>
                  <v-col class="py-0" cols="12" md="12">
                    <v-textarea
                        v-model="itemSelected.description"
                        :auto-grow="false" :clearable="true"
                        :hint="$t('projectsTask.fields.descriptionHint')" :no-resize="true"
                        :placeholder="$t('projectsTask.fields.description')" :rows="2"
                        dense outlined
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-container>
          </v-tab-item>
          <v-tab-item>
            <!--component bill materials-->
            <plan-bill-materials/>
          </v-tab-item>
        </v-tabs>
        </v-card-text>
        <v-divider/>
        <v-card-actions class="card-action">
          <v-spacer/>
          <v-btn class="mr-2" color="grey" outlined small tile @click="closeView">
            {{ $t('projectsTask.dialog.cancel') }}
          </v-btn>
          <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="save">
            {{ $t('projectsTask.dialog.save') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!--dialog confirm deleted-->
    <v-dialog v-model="completeTask" max-width="450px" persistent scrollable>
      <v-card>
        <v-card-title class="text-h5">
          <v-icon class="mr-2" color="error">mdi-alert</v-icon>
          {{ $t('projectsTask.dialog.title') }}
        </v-card-title>
        <v-divider/>
        <v-card-text align="center" class="mt-2 text-subtitle-1">{{ $t('projectsTask.dialog.messageTask') }}
        </v-card-text>
        <v-divider/>
        <v-card-actions class="card-action">
          <v-spacer/>
          <v-btn class="mr-2" color="grey" outlined small tile @click="cancel({})">
            {{ $t('projectsTask.dialog.cancel') }}
          </v-btn>
          <v-btn color="green darken-1" outlined small tile @click="closeTask">
            {{ $t('projectsTask.dialog.accept') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </fragment>
</template>

<script>
import VCurrency from '@/components/VCurrency';
import SelectionMap from '@/components/SelectionMap';
import taskMethod from '@/module/agriculture/crops-cycle/project-task/mixxin/taskMethod';
import PlanBillMaterials from '@/module/agriculture/crops-cycle/plan-bill-material/PlanBillMaterials';

export default {
  name: 'ProjectTasksModals',
  mixins: [taskMethod],
  components: {VCurrency, PlanBillMaterials, SelectionMap},
  data() {
    return {
      menu1: false,
      menu2: false,
      valid: false,
      tabs: 0
    };
  },
  computed: {
    hasAppointment() {
      return this.itemSelected.taskAppointmentList.length !== 0;
    }
  }
};
</script>