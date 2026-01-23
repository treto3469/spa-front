<template>
  <v-container fluid>
    <v-app-bar flat class="justify-center d-flex">
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light text-center">
        {{ $t('sideNav.security') }}
      </v-toolbar-title>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider class="pb-4"/>
    <v-row justify="center">
      <v-col cols="12" md="5" sm="6" v-for="(ele,index) in items" :key="index">
        <v-card class="elevation-3">
          <v-card-text @click="$router.push({name: ele.name})">
            <v-row class="text-center" justify="center">
              <v-col align-self="center" cols="12">
                <p class="text-h4"> {{ $t(ele.text) }}</p>
                <v-divider/>
                <v-icon color="primary" style="font-size: 8rem">{{ ele.icon }}</v-icon>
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
  name: 'BaseSecurity',
  components: {Breadcrumbs},
  data() {
    return {
      items: [
        {text: 'sideNav.role', icon: 'mdi-shield-key', href: 'role', name: 'role'},
        {text: 'sideNav.user', icon: 'mdi-shield-account', href: 'user', name: 'user'},
      ]
    };
  }
};
</script>

