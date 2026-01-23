<template>
  <v-treeview
      :items="items" class="ml-n5 overflow-hidden"
      expand-icon="" color="brown lighten-3"
      @update:active="changeDefaultFarm"
      :active="selection" item-key="id"
      v-if="items[0].children.length > 1"
      open-on-click activatable dense return-object
  >
    <template v-slot:prepend="{ item, open }">
      <v-icon v-if="item.base">
        {{ open ? 'mdi-map' : 'mdi-map-outline' }}
      </v-icon>
      <v-icon v-else>
        mdi-google-maps
      </v-icon>
    </template>
    <template v-slot:label="{ item, active }">
      <div @click="active ? $event.stopPropagation() : null" style="width:100%;margin:-5px;padding:5px">
        {{ item.name }}
      </div>
    </template>
  </v-treeview>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';
import UserService from '@/services/UserService';

export default {
  name: 'ChangeDefaultFarm',
  data() {
    return {
      selection: [],
      children: null
    };
  },
  mounted() {
    this.reloadTree();
    this.selection = [JSON.parse(localStorage.getItem('farmSelected'))];
  },
  watch: {
    farmList: 'reloadTree'
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading'
    }),
    changeDefaultFarm(selected) {
      if ((selected.length > 0 && (this.selection[0] && selected[0].id !== this.selection[0].id)) ||
          (selected.length > 0 && this.selection[0] === null)) {
        this.showLoading();
        UserService.changeDefaultFarm(selected[0])
            .then(() => {
              localStorage.setItem('farmSelected', JSON.stringify(selected[0]));
              location.reload();
            });
      }
    },
    reloadTree() {
      if (this.farmList.length !== 0) {
        this.children = [].concat(this.farmList);
      } else {
        this.children = JSON.parse(localStorage.getItem('farmList'));
      }
    }
  },
  computed: {
    ...mapGetters({
      globalConfig: 'general/globalConfig',
      farmList: 'farms/farmList'
    }),
    items() {
      return [
        {
          id: 1,
          name: this.$t('farms.table.unit'),
          base: true,
          children: this.children || []
        }
      ];
    }
  }
};
</script>

<style lang="scss">
.default-farm {
  max-width: 200px;

  .v-input__control {
    .v-input__slot {
      &:before {
        border: none;
      }

      .v-select__slot {
        .v-select__selections {
          .v-select__selection.v-select__selection--comma {
            padding-left: 9px;
            color: white;
          }

          input {
            display: none;
          }
        }

        .v-input__append-inner {
          display: none;
        }
      }
    }
  }
}
</style>
