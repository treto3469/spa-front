<template>
  <v-navigation-drawer
      v-model="primaryDrawer.model"
      :clipped="primaryDrawer.clipped"
      :floating="primaryDrawer.floating"
      :mini-variant="primaryDrawer.mini"
      :permanent="primaryDrawer.type === 'permanent'"
      :temporary="primaryDrawer.type === 'temporary'"
      class="d-print-none"
      :expand-on-hover="expand"
      app overflow dark overlay-color="brown">
    <change-default-farm/>
    <v-list class="sidebar-list" dense>
      <template v-for="item in items">
        <v-list-group v-if="(item.children && hasPermission(item.role))" :key="item.title"
                      v-model="item.model" :prepend-icon="item.model ? item.icon : item['icon-alt']"
                      append-icon="" class="line-list" color="brown lighten-3">
          <template v-slot:activator>
            <v-list-item-action>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-action>
            <v-list-item-content>
              <v-list-item-title>
                {{ item.title }}
              </v-list-item-title>
            </v-list-item-content>
          </template>
          <template v-for="(child, i) in item.children">
            <v-list-item
                v-if="hasPermission(child.role)" :key="i" :to="{name: child.href}" dense href="subItem.href" link>
              <!--  <v-list-item-action>
                    <v-icon small>{{ child.icon }}</v-icon>
                </v-list-item-action>-->
              <v-list-item-content>
                <v-list-item-title>
                  {{ child.title }}
                </v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </template>
        </v-list-group>
        <v-list-item v-if="(!item.children && hasPermission(item.role))" :key="item.title" :to="{name: item.href}"
                     color="brown lighten-3" dense href="item.href" link>
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>
              {{ item.title }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </template>
    </v-list>
    <v-btn class="float-right" @click="changeMenu()" v-if="!expand">
      <v-icon v-if="primaryDrawer.mini">mdi-arrow-right</v-icon>
      <v-icon v-else>mdi-arrow-left</v-icon>
    </v-btn>
  </v-navigation-drawer>
</template>
<script>
import {mapGetters} from 'vuex';
import i18n from '@/plugins/i18n';
import ChangeDefaultFarm from '@/components/ChangeDefaultFarm';

export default {
  name: 'app-layout-sidenav',
  components: {ChangeDefaultFarm},
  data: () => ({
    primaryDrawer: {
      model: null,
      type: 'permanent',
      clipped: true,
      floating: false,
      mini: true,
    }
  }),
  methods: {
    changeMenu() {
      this.primaryDrawer.mini = !this.primaryDrawer.mini;
    },
    hasPermission(role) {
      let flag = false;
      if (role[0] === 'All') {
        return true;
      } else {
        role.forEach((r) => {
          if (!!this.roles.find((f) => f.indexOf(r) !== -1)) {
            flag = true;
          }
        });
      }
      return flag;
    }
  },
  computed: {
    ...mapGetters({
      roles: 'login/roles',
      expand: 'general/expand'
    }),
    items: () => [
      {title: i18n.t('sideNav.dashboard'), icon: 'mdi-view-dashboard', href: 'dashboard', role: ['All']},
      {title: i18n.t('sideNav.monitoring'), icon: 'mdi-monitor-multiple', href: 'map', role: ['All']},
      {title: i18n.t('sideNav.cropCycle'), icon: ' mdi-vector-circle', href: 'cycle', role: ['Agriculture']},
      {
        title: i18n.t('sideNav.stockMovement'), icon: 'mdi-garage-variant',
        role: ['Inventory', 'Asset'], href: 'stock-movement'
      },
      {title: i18n.t('sideNav.vegetableHealth'), icon: 'mdi-bug', role: ['Agriculture'], href: 'disease-plague'},
      {title: i18n.t('sideNav.analysis'), icon: 'mdi-flask', role: ['Analysis'], href: 'base-analysis'},
      {
        title: i18n.t('sideNav.config'), icon: 'mdi-cog', href: 'base-config',
        role: ['Location', 'Nomenclature', 'Configuration', 'Project', 'Agriculture', 'Inventory'],
      },
      {title: i18n.t('sideNav.security'), icon: 'mdi-shield-account', role: ['Security'], href: 'base-security'}
    ]
  }
};
</script>

<style lang="scss">
.v-navigation-drawer.v-navigation-drawer--clipped.v-navigation-drawer--fixed.v-navigation-drawer--mini-variant.v-navigation-drawer--open {
  div.v-list-item__icon.v-list-group__header__prepend-icon {
    display: unset;
  }
}

.v-navigation-drawer.v-navigation-drawer--clipped.v-navigation-drawer--fixed.v-navigation-drawer--open {
  div.v-list-item__icon.v-list-group__header__prepend-icon {
    display: none;
  }
}

.sidebar-list {
  .v-list-item__action {
    margin-right: 14px !important;
  }

  .line-list {
    .v-list-group__items {
      border-left: solid 2px !important;
      position: relative;
      left: 1.6rem;

      a.v-list-item--active.v-list-item.v-list-item--link:before {
        content: "\2023";
        height: 0;
        display: inline-block;
        position: absolute;
        top: -8px;
        left: -5px;
        opacity: 1;
        font-size: 40px;
        font-stretch: unset;
      }

      a.v-list-item.v-list-item--link {
        .v-list-item__action {
          margin-left: 5px;
        }
      }
    }
  }
}
</style>
