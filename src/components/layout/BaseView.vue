<template>
  <v-container fluid>
    <!--title-->
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('address.table.title') }}
      </v-toolbar-title>
      <v-row justify="center">
        <v-text-field
            @input="$emit('searchTable', $event)" v-model="search"
            :label="$t('address.table.search')" class="search" clearable dense
            full-width prepend-inner-icon="mdi-magnify" :hide-details="true"
            rounded single-line solo
        />
      </v-row>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <!--table-->
    <v-card class="mx-auto">
      <v-card-title small>
        <v-icon class="mr-2">mdi-view-list</v-icon>
        <span class="mr-10"> {{ $t('address.table.list', {title: $t('address.table.title')}) }}</span>
        <v-btn v-if="hasWriter" color="primary" small @click="$emit('addOrEdit')">
          <v-icon>mdi-plus</v-icon>
          {{ $t('address.table.new', {name: $t('address.table.title')}) }}
        </v-btn>
      </v-card-title>
      <v-divider/>
        <v-data-table
            :headers="headers"
            :items="items"
            :items-per-page="15"
            :search="search"
            class="elevation-1"
        >
          <template v-slot:item.modified="{ item }">
            <label> {{ item.modified | formatDate }}</label>
          </template>
          <template v-slot:item.action="{ item }">
            <v-menu bottom left offset-y>
              <template v-slot:activator="{ on, attrs }">
                <v-btn v-bind="attrs" v-on="on" dark icon>
                  <v-icon color="grey">mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list dense min-width="150px">
                <v-list-item @click="viewItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-eye</v-icon>
                    {{ $t('address.table.view', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="editItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-pencil</v-icon>
                    {{ $t('address.table.edit', {name: ''}) }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="hasWriter" @click="deleteItem(item)">
                  <v-list-item-title class="text-capitalize">
                    <v-icon left small>mdi-delete</v-icon>
                    {{ $t('address.table.delete') }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-data-table>
      <template #body>
        <template #custom></template>
      </template>
    </v-card>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';

export default {
  name: 'BaseView',
  components: {Breadcrumbs},
  props: {
    title: {
      type: String,
      required: true
    },
    headers: {
      type: Array,
      default: () => []
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      search: '',
      hasWriter: this.$route.meta.hasWriter,
    };
  },
  render(h) {
    return h(this.$slots.table);
  }
};
</script>
