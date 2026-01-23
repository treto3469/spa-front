<template>
  <v-container fluid>
    <v-app-bar flat class="justify-center d-flex">
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light text-center">
        {{ $t('sideNav.inventory') }}
      </v-toolbar-title>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <v-row justify="center">
      <v-col cols="12" md="4" sm="6" v-for="(ele,index) in items" :key="index">
        <v-card class="elevation-3">
          <v-card-text @click="$router.push({name: ele.name})">
            <v-row class="text-center" justify="center">
              <v-col align-self="center" cols="12">
                <p class="text-h4"> {{ $t(ele.text) }}</p>
                <v-divider/>
                <v-icon color="primary" style="font-size: 6rem">{{ ele.icon }}</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider/>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';

export default {
  name: 'BaseInventory',
  components: {Breadcrumbs},
  data() {
    return {
      items: [
        {name: 'stock-movement', text: 'sideNav.stockMovement', icon: 'mdi-truck-fast'},
      ]
    };
  },
};
</script>

<style scoped>
.v-card__text {
  cursor: pointer;
}
</style>