<template>
  <v-container class="text-left">
    <v-row align="start" justify="start">
      <v-col cols="12">
        <h4 class="mb-2">
          {{ $t('popupContent.monitoring.title') }}
          <span>
            {{ content.properties.descTalhao }}
            <span v-if="content && content.data.variety">
              ({{ content.data.variety.variety.name }})
            </span>
          </span>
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
        :items="content.data.phenological"
        class="pb-0" :search="search"
        :items-per-page="-1"
        dense fixed-header
        hide-default-footer
        :height="content.data.phenological.length > 8 ? '300px': ''"
    >
      <template v-slot:item.changeDate="{ item }">
        {{ item.changeDate | formatDate('DD/MM/YYYY') }}
      </template>
    </v-data-table>
  </v-container>
</template>

<script>
export default {
  name: 'PhenologicalContent',
  props: {
    content: {
      type: Object,
      default: null
    },
  },
  data() {
    return {
      search: ''
    };
  },
  computed: {
    headers() {
      return [
        {text: this.$t('phenologicalEvolution.table.changeDate'), value: 'changeDate'},
        {text: this.$t('phenologicalEvolution.table.state'), value: 'state.phenologicalState.name'},
      ];
    }
  }
};
</script>
