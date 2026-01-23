<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('diseasePlague.table.vegetableHealth') }}
      </v-toolbar-title>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider/>
    <!--search-->
    <v-row class="mt-12" justify="center">
      <v-autocomplete
          v-model="search" :hide-details="true"
          :items="diseasePlagueList" :label="$t('crops.table.search')"
          class="search" clearable item-text="name"
          prepend-inner-icon="mdi-magnify" return-object rounded single-line
          solo @change="filterSearch()"
      />
    </v-row>
    <!--cards-->
    <v-row justify="center">
      <!--card plague-->
      <v-col cols="12" md="5">
        <v-card class="elevation-3">
          <v-card-text @click="$router.push({name: 'plague-view'})">
            <v-row class="text-center" justify="center">
              <v-col align-self="center" cols="12">
                <p class="text-h3"> {{ $t('plague.table.title') }}</p>
                <v-divider/>
                <v-icon color="primary" style="font-size: 10rem">mdi-ladybug</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            {{ $t('crops.table.title') }}:
            <span class="crops">
              <router-link v-for="link in plagueCrop"
                           :key="`${link.id}p`" :to="{name: 'plague-view', query: {id: link.id}}">
                {{ link.cropName }}
              </router-link>
            </span>
          </v-card-actions>
        </v-card>
      </v-col>
      <!--card disease-->
      <v-col cols="12" md="5">
        <v-card class="elevation-3">
          <v-card-text @click="$router.push({name: 'disease-view'})">
            <v-row class="text-center" justify="center">
              <v-col align-self="center" cols="12">
                <p class="text-h3"> {{ $t('disease.table.title') }}</p>
                <v-divider/>
                <v-icon color="primary" style="font-size: 10rem">mdi-bacteria</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            {{ $t('crops.table.title') }}:
            <span class="crops">
              <router-link v-for="link in diseaseCrop"
                           :key="`${link.id}d`" :to="{name: 'disease-view', query: {id: link.id}}">
                {{ link.cropName }}
              </router-link>
            </span>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import {mapGetters} from 'vuex';
import Breadcrumbs from '@/components/Breadcrumbs';

export default {
  name: 'DiseasePlague',
  components: {Breadcrumbs},
  data() {
    return {
      search: ''
    };
  },
  methods: {
    filterSearch() {
      this.search.type === 'plague' ?
          this.$router.push({
            name: 'plague-view',
            query: {
              crop: this.search.crop.id, stage: this.search.cropStage.id,
              damage: this.search.plagueDamage.damageLocation, variant: this.search.id
            }
          }) :
          this.$router.push({
            name: 'disease-view',
            query: {
              crop: this.search.crop.id, stage: this.search.cropStage.id,
              damage: this.search.damageLocation, variant: this.search.id
            }
          });
    }
  },
  computed: {
    ...mapGetters({
      diseasePlagueList: 'diseasePlague/diseasePlagueList',
    }),
    plagueCrop() {
      return _.uniqBy(this.diseasePlagueList
          .filter((f) => f.type === 'plague')
          .map((t) => t.crop), 'cropName');
    },
    diseaseCrop() {
      return _.uniqBy(this.diseasePlagueList
          .filter((f) => f.type === 'disease')
          .map((t) => t.crop), 'cropName');
    }
  }
};
</script>

<style lang="scss" scoped>
.card-action {
  padding: 8px 25px;
  color: gray;
}

.v-card__text {
  cursor: pointer;
}

.crops {
  color: #0774b4;

  a {
    margin-left: 3px;

    &:not(:last-child) {
      &:after {
        content: ',';
      }
    }
  }
}

.search {
  margin-bottom: 25px;
  min-width: 500px;
}
</style>
