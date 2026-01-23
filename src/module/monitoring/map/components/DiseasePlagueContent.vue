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
        :items="getHealth"
        class="pb-0" :search="search"
        :items-per-page="-1"
        dense fixed-header
        hide-default-footer
        :height="getHealth.length > 8 ? '300px': ''"
    >
      <template v-slot:item.detected="{ item }">
        <v-icon v-if="item.type === 'plague'" color="#4CAF50" small>mdi-ladybug</v-icon>
        <v-icon v-else color="#2497d3" small>mdi-bacteria</v-icon>
        <router-link :to="{name: `${item.type}-view`, query:{
              crop: item.cropId, stage: item.cropStageId,
              damage: (item.type === 'plague') ? item.damage.damageLocation : item.damage, variant: item.id
            }}"> {{ item.name }}
        </router-link>
      </template>
      <template v-slot:item.damage="{ item }">
        <span v-if="item.type === 'plague'">
              {{ item.damage.title }} ({{ $t('diseaseDamageVariants.select.' + item.damage.damageLocation) }})
            </span>
        <span v-else>{{ $t('diseaseDamageVariants.select.' + item.damage) }}</span>
      </template>
      <template v-slot:item.status="{ item }">
        <span v-if="item.type === 'plague'">
              {{ item.status.name }} ({{ $t('plagueStatus.select.' + item.status.insectStatus) }})
            </span>
        <span v-else>---</span>
      </template>
      <template v-slot:item.date="{ item }">
        {{ item.date | formatDate('DD/MM/YYYY') }}
      </template>
      <template v-slot:item.close="{ item }">
        <v-icon v-if="item.close === 'Detected'" @click="closeDetected(item)" color="red darken-1">
          mdi-close-circle
        </v-icon>
        <v-icon v-else class="ml-2" color="green darken-1">
          mdi-checkbox-marked-circle
        </v-icon>
      </template>
    </v-data-table>
  </v-container>
</template>

<script>
import {mapActions} from 'vuex';

export default {
  name: 'DiseasePlagueContent',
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
  methods: {
    ...mapActions({
      updateDiseaseVariant: 'diseasePlague/updateDiseaseVariant',
      updatePlagueVariant: 'diseasePlague/updatePlagueVariant',
    }),
    closeDetected(item) {
      item.type === 'plague' ?
          this.updatePlagueVariant({...item.object, status: 'Controlled'}) :
          this.updateDiseaseVariant({...item.object, status: 'Controlled'});
    }
  },
  computed: {
    getHealth() {
      return this.content !== null ?
          this.content.data.health
              .map((m) => {
                if (m.type === 'plague') {
                  return {
                    id: m.plagueVariants.id,
                    name: m.plagueVariants.plague.name,
                    damage: m.plagueVariants.plagueDamage,
                    status: m.plagueVariants.plagueStatus,
                    cropCycle: m.cropCycle.title,
                    crop: m.plagueVariants.crop.cropName,
                    cropId: m.plagueVariants.crop.id,
                    cropStage: m.plagueVariants.cropStage.name,
                    cropStageId: m.plagueVariants.cropStage.id,
                    type: m.type,
                    date: m.detectedDate,
                    close: m.status,
                    object: m
                  };
                } else {
                  return {
                    id: m.diseaseVariants.id,
                    name: m.diseaseVariants.disease.name,
                    damage: m.diseaseVariants.damageLocation,
                    status: null,
                    cropCycle: m.cropCycle.title,
                    crop: m.diseaseVariants.crop.cropName,
                    cropId: m.diseaseVariants.crop.id,
                    cropStage: m.diseaseVariants.cropStage.name,
                    cropStageId: m.diseaseVariants.cropStage.id,
                    type: m.type,
                    date: m.detectedDate,
                    close: m.status,
                    object: m
                  };
                }
              }) : [];
    },
    headers() {
      return [
        {text: `${this.$t('disease.table.title')} / ${this.$t('plague.table.title')}`, value: 'detected'},
        {text: this.$t('plagueDamage.table.title'), value: 'damage'},
        {text: this.$t('plagueStatus.table.title'), value: 'status'},
        {text: this.$t('plagueDamageVariants.table.cropStage'), value: 'cropStage'},
        {text: this.$t('diseasePlague.table.date'), value: 'date'},
        {text: this.$t('diseasePlague.table.close'), align: 'center', value: 'close'},
      ];
    }
  }
};
</script>
