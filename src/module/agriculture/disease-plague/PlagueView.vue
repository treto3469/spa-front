<template>
  <v-container fluid>
    <v-app-bar flat>
      <v-toolbar-title class="mr-6 ml-2 pr-6 text-h4 font-weight-light">
        {{ $t('diseasePlague.table.vegetableHealth') }}
      </v-toolbar-title>
    </v-app-bar>
    <breadcrumbs/>
    <v-divider/>
    <!--card-->
    <v-row justify="start">
      <v-col cols="4" md="3">
        <v-card class="elevation-3 list-plague">
          <v-toolbar>
            <v-select
                v-model="changeView" :hide-details="true"
                :items="selectView" :persistent-hint="false" flat
                item-text="text" item-value="value" return-object solo @change="$router.push({name: 'disease-view'})"
            />
          </v-toolbar>
          <v-divider/>
          <v-row class="ma-0" justify="center">
            <v-col class="pb-0" cols="11">
              <v-text-field
                  v-model="search"
                  :persistent-hint="false"
                  clearable
                  dense prepend-inner-icon="mdi-magnify" solo
              />
            </v-col>
          </v-row>
          <v-treeview
              :activatable="true" :active.sync="selection"
              :items="plagueList" :open.sync="open"
              :search="search" dense
              item-key="id" open-on-click return-object shaped @update:active="selectTree"
          >
            <template v-slot:label="{ item, active }">
              <div @click="active ? $event.stopPropagation() : null" style="width:100%;margin:-5px;padding:5px">
                {{ item.name }}
              </div>
            </template>
          </v-treeview>
        </v-card>
      </v-col>
      <v-col class="pl-0" cols="8" md="9">
        <v-card class="list-plague pa-3">
          <v-row v-if="item !== null" justify="space-around">
            <v-col cols="12" md="4">
              <v-card class="elevation-3">
                <v-carousel v-if="item" v-model="carousel" cycle height="350">
                  <v-carousel-item
                      v-if="item.plague.image"
                      :lazy-src="`${server}/api/attachments/Plague/ ${item.plague.imageType}/${item.plague.image}`"
                      :src="`${server}/api/attachments/Plague/${item.plague.imageType}/${item.plague.image}`" contain
                      reverse-transition="fade-transition" transition="fade-transition" @click="dialog = true"
                  />
                  <v-carousel-item
                      v-if="item.plagueStatus.image"
                      :lazy-src="`${server}/api/attachments/Plague/${item.plagueStatus.imageType}/${item.plagueStatus.image}`"
                      :src="`${server}/api/attachments/Plague/${item.plagueStatus.imageType}/${item.plagueStatus.image}`"
                      contain
                      reverse-transition="fade-transition" transition="fade-transition" @click="dialog = true"
                  />
                  <v-carousel-item
                      v-for="(img,i) in item.images" v-if="item.images.length > 0" :key="i"
                      :lazy-src="`${server}/api/attachments/Plague/${img.imageType}/${img.image}`"
                      :src="`${server}/api/attachments/Plague/${img.imageType}/${img.image}`" contain
                      reverse-transition="fade-transition" transition="fade-transition" @click="dialog = true"
                  />
                </v-carousel>
                <v-card-actions>
                  <v-spacer/>
                  <v-tooltip left>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn v-bind="attrs" v-on="on" color="red" icon large @click="show(item)">
                        <v-icon>mdi-bug</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t('diseasePlague.table.report') }}</span>
                  </v-tooltip>
                </v-card-actions>
              </v-card>
            </v-col>
            <v-col cols="12" md="8">
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('plague.fields.commonName') }}: </span>
                <span>{{ item.plague.commonName }}</span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('plagueStatus.table.title') }}: </span>
                <span>
                   {{ `${item.plagueStatus.name} (${$t('plagueStatus.select.' + item.plagueStatus.insectStatus)})` }}
                </span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('plagueDamage.table.title') }}: </span>
                <span>
                  {{ `${item.plagueDamage.title} (${$t('plagueDamage.select.' + item.plagueDamage.damageLocation)})` }}
                </span>
              </v-banner>
              <v-banner v-for="(head,i) in item.group.head" :key="i" class="banner-head">
                <span v-html="head.key"/>
                <span v-html="head.value"/>
              </v-banner>
            </v-col>
            <v-col cols="12">
              <v-expansion-panels popout>
                <v-expansion-panel v-for="(body, i) in item.group.body" :key="i" hide-actions>
                  <v-expansion-panel-header>
                    <v-row justify="start">
                      <span v-html="body.key"/>
                    </v-row>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-divider/>
                    <v-card-text v-html="body.value"/>
                  </v-expansion-panel-content>
                </v-expansion-panel>
                <v-expansion-panel key="000000" hide-actions>
                  <v-expansion-panel-header>
                    <v-row justify="start">
                      <span class="font-weight-bold">{{ $t('plague.fields.controlDescription') }}:</span>
                    </v-row>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-divider/>
                    <v-card-text v-html="item.plague.controlDescription"/>
                  </v-expansion-panel-content>
                </v-expansion-panel>
                <v-expansion-panel key="000001" hide-actions>
                  <v-expansion-panel-header>
                    <v-row justify="start">
                      <span class="font-weight-bold"> {{ $t('plagueDamage.table.title') }}:</span>
                    </v-row>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-divider/>
                    <v-card-text v-html="item.plagueDamage.description"/>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <!--report disease-->
    <v-row justify="center">
      <v-dialog v-model="dialog1" max-width="750px" persistent scrollable>
        <v-card class="mx-auto">
          <v-card-title class="text-h5" small>
            <v-icon class="mr-2" color="error">mdi-alert</v-icon>
            {{ $t('diseasePlague.table.reportTitle') }}
          </v-card-title>
          <v-divider class="pb-4"/>
          <v-card-text class="pb-0">
            <v-form ref="form" v-model="valid">
              <v-container>
                <v-row>
                  <v-col>
                    <v-select
                        v-model="cropCycle"
                        :items="cropCycleList" :label="$t('cropCycle.table.title')"
                        :rules="selectRule" class="required"
                        dense item-text="title"
                        item-value="id" outlined placeholder=" "
                        return-object
                    />
                  </v-col>
                  <v-col>
                    <v-menu
                        v-if="cropCycle.id" ref="menu1"
                        :close-on-content-click="true" max-width="290px" min-width="290px"
                        offset-y transition="scale-transition">
                      <template v-slot:activator="{ on }">
                        <v-text-field
                            v-on="on" :label="$t('diseasePlague.table.date')"
                            :rules="requireRules"
                            :value="startDate | formatDate('DD/MM/YYYY')" class="required" dense outlined
                            placeholder=" " readonly required
                        />
                      </template>
                      <v-date-picker
                          v-model="startDate" no-title @input="menu1 = false"
                      />
                    </v-menu>
                  </v-col>
                </v-row>
                <v-row class="d-block mb-n3 mx-n6" v-if="cropCycle.id">
                  <selection-map
                      v-model="locations"
                      :items="cropCycle.locationList"
                      item-text="name" item-value="id"
                      multiple
                  />
                </v-row>
              </v-container>
            </v-form>
          </v-card-text>
          <v-divider/>
          <v-card-actions class="card-action">
            <v-spacer/>
            <v-btn class="mr-2" color="grey" outlined small tile @click="close">
              {{ $t('diseasePlague.dialog.cancel') }}
            </v-btn>
            <v-btn :disabled="!valid" class="px-5" color="primary" small tile @click="saveReport">
              {{ $t('diseasePlague.dialog.save') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <!-- dialog zoom image-->
    <v-row justify="center">
      <v-dialog v-model="dialog" max-width="800px" scrollable>
        <v-card>
          <v-carousel v-if="item" v-model="carousel" cycle>
            <v-carousel-item
                v-if="item.plague.image"
                :lazy-src="`${server}/api/attachments/Plague/ ${item.plague.imageType}/${item.plague.image}`"
                :src="`${server}/api/attachments/Plague/${item.plague.imageType}/${item.plague.image}`" contain
                reverse-transition="fade-transition" transition="fade-transition"
            />
            <v-carousel-item
                v-if="item.plagueStatus.image"
                :lazy-src="`${server}/api/attachments/Plague/${item.plagueStatus.imageType}/${item.plagueStatus.image}`"
                :src="`${server}/api/attachments/Plague/${item.plagueStatus.imageType}/${item.plagueStatus.image}`"
                contain
                reverse-transition="fade-transition" transition="fade-transition"
            />
            <v-carousel-item
                v-for="(img,i) in item.images" v-if="item.images.length > 0" :key="i"
                :lazy-src="`${server}/api/attachments/Plague/${img.imageType}/${img.image}`"
                :src="`${server}/api/attachments/Plague/${img.imageType}/${img.image}`"
                contain reverse-transition="fade-transition" transition="fade-transition"
            />
          </v-carousel>
        </v-card>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<script>
import Breadcrumbs from '@/components/Breadcrumbs';
import {mapActions, mapGetters} from 'vuex';
import SelectionMap from '@/components/SelectionMap';

export default {
  name: 'DiseasePlague',
  components: {SelectionMap, Breadcrumbs},
  data() {
    return {
      dialog: false,
      dialog1: false,
      valid: false,
      imageDialog: '',
      item: null,
      locations: null,
      startDate: null,
      carousel: null,
      cropCycle: {id: null},
      changeView: {value: 'plague'},
      server: process.env.VUE_APP_BACK_API,
      selection: [{id: this.$route.query.id}],
      open: [],
      search: '',
    };
  },
  created() {
    if (this.$route.query.variant && this.plagueList.length !== 0) {
      this.loadItemTree();
    }
  },
  watch: {
    plagueList: 'loadItemTree'
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      plagueVariantCropCycle: 'diseasePlague/plagueVariantCropCycle'
    }),
    selectTree(selected) {
      if (!this.item || selected.length > 0) {
        this.item = selected[0];
        const list = this.item.plague.description.split('</p>');
        if (list[list.length - 1] === '') {
          list.pop();
        }
        this.item.group = {head: [], body: []};
        list.map((l) => {
          const a = l.slice(3);
          const index = a.indexOf('</strong>');
          return {key: a.slice(0, index + 9), value: a.slice(index + 9)};
        }).forEach((e) => e.value.length > 150 ? this.item.group.body.push(e) : this.item.group.head.push(e));

        this.$router.replace({
          name: 'plague-view', query: {
            crop: this.item.crop.id, stage: this.item.cropStage.id,
            damage: this.item.plagueDamage.damageLocation, variant: this.item.id
          }
        }).catch(() => {
          return;
        });
      }
    },
    zoom(item) {
      this.dialog = true;
    },
    saveReport() {
      this.showLoading();
      this.plagueVariantCropCycle({
        cropCycle: {id: this.cropCycle.id},
        plagueVariants: {id: this.item.id},
        locationList: this.locations.map((l) => l.id),
        detectedDate: this.startDate
      });
      this.close();
    },
    show(item) {
      this.dialog1 = true;
      this.item = item;
    },
    close() {
      this.dialog1 = false;
      this.cropCycle = {id: null};
      this.locations = null;
      this.startDate = null;
    },
    loadItemTree() {
      if (this.$route.query.variant) {
        const c = this.plagueList.find((c) => c.id === parseInt(this.$route.query.crop));
        const s = c.children.find((s) => s.id === parseInt(this.$route.query.stage));
        const d = s.children.find((d) => d.damage === this.$route.query.damage);
        this.open = [].concat(c, s, d);
        setTimeout(() => this.selection = [{id: this.$route.query.variant}], 200);
      }
    }
  },
  computed: {
    ...mapGetters({
      selectRule: 'general/selectRule',
      requireRules: 'general/requireRules',
      cropCycleList: 'cropCycle/cropCycleList',
      diseasePlagueList: 'diseasePlague/diseasePlagueList',
      plagueList: 'diseasePlague/plagueList',
      selectView: 'diseasePlague/selectView',
    }),
    maxHeight: () => window.screen.availHeight - 210
  }
};
</script>

<style>
.list-plague {
  min-height: 450px;
}

.v-treeview {
  overflow: auto;
  max-height: 600px;
}

.v-banner.banner-head > .v-banner__wrapper {
  padding: 8px 8px 8px 24px !important;
}

</style>
