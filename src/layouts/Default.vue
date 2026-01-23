<template>
  <v-app>
    <layout-sidenav :menu-property="primaryDrawer"/>
    <layout-navbar :clipped-menu="primaryDrawer.clipped" @clicked="onChangeModel"/>
    <!-- Sizes your content based upon application components -->
    <v-main style="background-color: #f3f3f3">
      <!-- Provides the application the proper gutter -->
      <!-- If using vue-router -->
      <router-view/>
    </v-main>
    <layout-footer/>
  </v-app>
</template>

<script>
import LayoutFooter from '@/components/layout/LayoutFooter';
import LayoutNavbar from '@/components/layout/LayoutNavbar';
import LayoutSidenav from '@/components/layout/LayoutSidenav';

export default {

  components: {
    LayoutFooter,
    LayoutNavbar,
    LayoutSidenav
  },
  data: () => ({
    primaryDrawer: {
      model: true,
      clipped: true,
    }
  }),
  methods: {
    onChangeModel() {
      this.primaryDrawer.value = !this.primaryDrawer.value;
    }
  }
};
</script>
