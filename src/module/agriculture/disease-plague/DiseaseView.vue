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
        <v-card class="elevation-3 list">
          <v-toolbar>
            <v-select
                v-model="changeView" :hide-details="true"
                :items="selectView" :persistent-hint="false" flat
                item-text="text" item-value="value" return-object solo @change="$router.push({name: 'plague-view'})"
            />
          </v-toolbar>
          <v-divider/>
          <v-row justify="center">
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
              :items="diseaseList" :open.sync="open"
              :search="search" dense
              item-key="id" open-on-click return-object shaped @update:active="selectTree"
          />
        </v-card>
      </v-col>
      <v-col class="pl-0" cols="8" md="9">
        <v-card class="list-disease pa-3">
          <v-row v-if="item !== null" dense justify="space-around">
            <v-col cols="12" md="4">
              <v-card class="elevation-3">
                <v-carousel v-if="item.images.length > 0" v-model="carousel" height="300">
                  <v-carousel-item
                      v-for="(img,i) in item.images" :key="i"
                      :lazy-src="`${server}/api/attachments/Disease/${img.imageType}/${img.image}`"
                      :src="`${server}/api/attachments/Disease/${img.imageType}/${img.image}`"
                      class="grey lighten-2"
                      contain cycle
                      reverse-transition="fade-transition" transition="fade-transition" @click="zoom(img)"
                  />
                </v-carousel>
                <!-- <v-img :lazy-src="`${server}/api/attachments/Disease/${item.imageType}/${item.image}`"
                        :src="`${server}/api/attachments/Disease/${item.imageType}/${item.image}`"
                        @click="zoom(item)" aspect-ratio="1" contain max-height="350" max-width="450px"
                 >
                   <template v-slot:placeholder>
                     <v-row align="center" class="fill-height ma-0" justify="center">
                       <v-progress-circular color="grey lighten-5" indeterminate>
                       </v-progress-circular>
                     </v-row>
                   </template>
                 </v-img>-->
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
                <span class="font-weight-bold">{{ $t('disease.fields.fieldDistribution') }}: </span>
                <span>{{ item.disease.fieldDistribution }}</span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('disease.fields.cycle') }}: </span>
                <span>{{ item.disease.cycle }}</span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('disease.fields.inoculumSources') }}: </span>
                <span>{{ item.disease.inoculumSources }}</span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('disease.fields.diseaseType') }}: </span>
                <span v-if="item.disease.diseaseType">
                  {{ $t('disease.select.' + item.disease.diseaseType) }}
                </span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('disease.fields.disseminationPathwayList') }}: </span>
                <span v-for="e in item.disease.disseminationPathwayList" :key="e">
                      {{ $t('disease.select.' + e) }},
                    </span>
              </v-banner>
              <v-banner class="banner-head">
                    <span class="font-weight-bold">{{
                        $t('disease.fields.disseminationPenetrationPathWayList')
                      }}: </span>
                <span v-for="e in item.disease.disseminationPenetrationPathWayList" :key="e">
                      {{ $t('disease.select.' + e) }},
                    </span>
              </v-banner>
              <v-banner class="banner-head">
                <span class="font-weight-bold">{{ $t('disease.fields.penetrationPathWayList') }}: </span>
                <span v-for="e in item.disease.penetrationPathWayList" :key="e">
                      {{ $t('disease.select.' + e) }},
                    </span>
              </v-banner>
            </v-col>
            <v-col cols="12">
              <v-expansion-panels v-model="expandPane" popout>
                <v-expansion-panel hide-actions>
                  <v-expansion-panel-header>
                    <v-row justify="start">
                      <span class="font-weight-bold">{{ $t('disease.fields.causes') }}: </span>
                    </v-row>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-divider/>
                    <v-card-text v-html="item.disease.causes"/>
                  </v-expansion-panel-content>
                </v-expansion-panel>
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
          <v-carousel v-if="item" v-model="carousel">
            <v-carousel-item
                v-for="(img,i) in item.images" :key="i"
                :lazy-src="`${server}/api/attachments/Disease/${img.imageType}/${img.image}`"
                :src="`${server}/api/attachments/Disease/${img.imageType}/${img.image}`"
                contain
                cycle reverse-transition="fade-transition" transition="fade-transition"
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
  name: 'DiseaseView',
  components: {SelectionMap, Breadcrumbs},
  data() {
    return {
      dialog: false,
      dialog1: false,
      valid: false,
      imageDialog: '',
      item: null,
      carousel: 0,
      expandPane: 0,
      locations: null,
      startDate: null,
      cropCycle: {id: null},
      changeView: {value: 'disease'},
      server: process.env.VUE_APP_BACK_API,
      selection: [{id: this.$route.query.id}],
      open: [],
      search: '',
    };
  },
  created() {
    if (this.$route.query.variant && this.diseaseList.length !== 0) {
      this.loadItemTree();
    }
  },
  watch: {
    diseaseList: 'loadItemTree'
  },
  methods: {
    ...mapActions({
      showLoading: 'general/showLoading',
      hideLoading: 'general/hideLoading',
      diseaseVariantCropCycle: 'diseasePlague/diseaseVariantCropCycle'
    }),
    selectTree(selected) {
      if (!this.item || selected.length > 0) {
        this.item = selected[0];
        const list = this.item.disease.description.split('</p>');
        if (list[list.length - 1] === '') {
          list.pop();
        }
        this.item.group = {body: []};
        this.item.group.body = list.map((l) => {
          const a = l.slice(3);
          const index = a.indexOf('</strong>');
          return {key: a.slice(0, index + 9), value: a.slice(index + 9)};
        });
        this.expandPane = 0;
        this.$router.replace({
          name: 'disease-view', query: {
            crop: this.item.crop.id, stage: this.item.cropStage.id,
            damage: this.item.damageLocation, variant: this.item.id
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
      this.diseaseVariantCropCycle({
        cropCycle: {id: this.cropCycle.id},
        diseaseVariants: {id: this.item.id},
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
        const c = this.diseaseList.find((c) => c.id === parseInt(this.$route.query.crop));
        const s = c.children.find((s) => s.id === parseInt(this.$route.query.stage));
        const d = s.children.find((d) => d.damage === this.$route.query.damage);
        this.open = [].concat(c, s, d);
        setTimeout(() => this.selection = [{id: parseInt(this.$route.query.variant)}], 200);
      }
    }
  },
  computed: {
    ...mapGetters({
      selectRule: 'general/selectRule',
      requireRules: 'general/requireRules',
      cropCycleList: 'cropCycle/cropCycleList',
      diseasePlagueList: 'diseasePlague/diseasePlagueList',
      diseaseList: 'diseasePlague/diseaseList',
      selectView: 'diseasePlague/selectView',
    }),
    maxHeight: () => window.screen.availHeight - 210
  }
};
</script>


<style>
.list-disease {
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
