<template>
  <v-container class="text-left" style="min-width: 800px">
    <v-row align="start" justify="start">
      <v-col cols="12">
        <h4>
          {{ $t('popupContent.monitoring.title') }}
          <span>{{ content.properties.descTalhao }}</span>
        </h4>
        <h5>
          {{ $t('popupContent.monitoring.subTitle') }}
          <small v-if="content">{{ content.properties.nomeFazenda }}</small>
        </h5>
      </v-col>
    </v-row>
    <v-simple-table v-if="content.properties.isVariety === true" dense>
      <template v-slot:default>
        <tbody>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.cropName') }}:</td>
          <td class="text-left">{{ content.data.variety.cropCycle.crop.cropName }}</td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.plantingYear') }}:</td>
          <td class="text-left">{{ content.data.variety.plantingYear | formatDate('DD/MM/YYYY') }}</td>
        </tr>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.table.area') }}:</td>
          <td class="text-left">{{ content.data.variety.area }}</td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.variety') }}:</td>
          <td class="text-left">{{ content.data.variety.variety.name }}</td>
        </tr>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.table.plantCount') }}:</td>
          <td class="text-left">{{ content.data.variety.plantCount }}</td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.resistant') }}:</td>
          <td class="text-left">
            <v-icon v-if="content.data.variety.resistant" class="ml-2" color="green darken-1">
              mdi-checkbox-marked-circle
            </v-icon>
            <v-icon v-else class="ml-2" color="red darken-1">
              mdi-close-circle
            </v-icon>
          </td>
        </tr>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.table.space') }}:</td>
          <td class="text-left">{{ content.data.variety.cropSpacing }}m X {{ content.data.variety.rowSpacing }}m</td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.rowNumber') }}:</td>
          <td class="text-left">{{ content.data.variety.rowNumber }}</td>
        </tr>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.plantingArea') }}:</td>
          <td class="text-left">
            {{ content.data.variety.plantingArea }}
            {{ content.data.variety.plantingAreaUm ? content.data.variety.plantingAreaUm.code : '' }} /
            {{ content.data.variety.yield }} {{ content.data.variety.yieldUm ? content.data.variety.yieldUm.code : '' }}
          </td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.failuresPercent') }}:</td>
          <td class="text-left">{{ content.data.variety.failuresPercent }} %</td>
        </tr>
        <tr>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.clone') }}:</td>
          <td class="text-left">{{ content.data.variety.clone }}</td>
          <td class="text-right font-weight-bold">{{ $t('cropCycle.fields.graft') }}:</td>
          <td class="text-left">{{ content.data.variety.graft }}</td>
        </tr>
        </tbody>
      </template>
    </v-simple-table>
  </v-container>
</template>

<script>
export default {
  name: 'VarietyContent',
  props: {
    content: {
      type: Object,
      default: null
    },
  }
};
</script>
