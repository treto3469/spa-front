<template>
  <v-breadcrumbs :items="breadcrumbs" class="breadcrumbs-styled">
    <template v-slot:divider>
      <v-icon large>mdi-menu-right</v-icon>
    </template>
    <template v-slot:item="{ item }">
      <v-breadcrumbs-item :disabled="item.disabled" :to="item.href">
        {{ $t(item.text) }}
      </v-breadcrumbs-item>
    </template>
  </v-breadcrumbs>
</template>

<script>
export default {
  name: 'Breadcrumbs',
  data() {
    return {
      breadcrumbs: this.$route.meta.breadcrumbs
    };
  }
};
</script>

<style lang="scss" scoped>
.breadcrumbs-styled {
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  position: relative;
  top: -15px;
  margin-bottom: -15px;

  li {
    a {
      color: grey;
    }
  }
}
</style>
