<template>
  <v-container class="pa-0" fluid>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('projectsTask.table.list', {title: $t('projectsTask.table.title')}) }}</span>
        <v-btn v-if="hasWriter" :disabled="cycleSelected.project.id === ''" color="primary" small
               @click="addOrEdit">
          <v-icon>mdi-plus</v-icon>
          {{ $t('projectsTask.table.new', {name: $t('projectsTask.table.title')}) }}
        </v-btn>
        <v-spacer/>
        <v-text-field
            v-model="search" :hide-details="true"
            :label="$t('projectsTask.table.search')" class="search" clearable
            dense outlined prepend-inner-icon="mdi-magnify" rounded single-line
        />
      </v-card-title>
      <v-divider/>
      <v-data-table
          :headers="headers"
          :items="projectTaskList"
          :items-per-page="15"
          :search="search"
          :single-expand="false"
          class="elevation-1"
          group-by="taskStatus"
          group-desc multi-sort
          item-key="name"
          :sort-by="['expectedStartDate', 'priority']"
      >
        <template v-slot:group.header="{ group, headers }">
          <td :colspan="headers.length">
            <span class="text-uppercase font-weight-bold">
              {{ group }}
            </span>
          </td>
        </template>
        <template v-slot:item.expectedStartDate="{ item }">
          <span>{{ item.expectedStartDate | formatDate }}</span>
        </template>
        <template v-slot:item.priority="{ item }">
          <span>{{ $t('projectsTask.select.' + item.priority) }}</span>
        </template>
        <template v-slot:item.expectedEndDate="{ item }">
          <span>{{ item.expectedEndDate | formatDate }}</span>
        </template>
        <template v-slot:item.action="{ item }">
          <v-btn class="mr-2 text-capitalize" color="grey" outlined small tile @click="appointments(item)">
            <v-icon left small>mdi-view-list</v-icon>
            {{ $t('projectsTask.table.appointment') }}
          </v-btn>
          <v-menu bottom left offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn v-bind="attrs" v-on="on" dark icon>
                <v-icon color="grey">mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list dense min-width="150px">
              <v-list-item v-if="hasWriter" @click="copyItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-content-copy</v-icon>
                  {{ $t('projectsTask.table.copyItem') }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="editItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-pencil</v-icon>
                  {{ $t('projectsTask.table.edit', {name: ''}) }}
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                <v-list-item-title class="text-capitalize">
                  <v-icon left small>mdi-delete</v-icon>
                  {{ $t('projectsTask.table.delete') }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card>
    <!--dialog confirm deleted-->
    <v-row justify="center">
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
    </v-row>
  </v-container>
</template>

<script>
import taskMethod from '@/module/agriculture/crops-cycle/project-task/mixxin/taskMethod';

export default {
  name: 'ProjectTasks',
  mixins: [taskMethod],
  data() {
    return {
      search: '',
      dialog: false,
      hasWriter: this.$route.meta.hasWriter,
    };
  }
};
</script>
