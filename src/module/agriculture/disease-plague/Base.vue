<template>
  <router-view/>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';

export default {
  name: 'Base',
  created() {
    this.showLoading();
    this.reset();
    Promise.all([
      this.fetchListLocations(),
      this.fetchListCrops(),
      this.fetchListCropCycle(),
      this.fetchListDisease(),
      this.fetchListPlague()
    ]).then(() => {
      this.fetchListMapDiseasePlague([this.diseaseList, this.plagueList]);
      this.hideLoading();
    });
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      fetchListCrops: 'crops/fetchListCrops',
      fetchListLocations: 'locations/fetchListLocations',
      fetchListPlague: 'plague/fetchListPlague',
      fetchListDisease: 'disease/fetchListDisease',
      fetchListCropCycle: 'cropCycle/fetchListCropCycle',
      fetchListMapDiseasePlague: 'diseasePlague/fetchListMapDiseasePlague',
      reset: 'diseasePlague/reset',
    })
  },
  computed: {
    ...mapGetters({
      plagueList: 'plague/plagueList',
      diseaseList: 'disease/diseaseList'
    })
  }
};
</script>
