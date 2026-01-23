<template>
  <v-menu :max-height="notifyHeight" offset-y>
    <template v-slot:activator="{ on }">
      <v-btn v-on="on" class="mr-6" icon @click="changeNotify">
        <v-icon color="white">mdi-bell-outline</v-icon>
        <v-badge v-if="newNotify" :content="count" :overlap="true" color="red"/>
      </v-btn>
    </template>
    <v-list v-if="items.length !== 0" two-line>
      <v-list-item v-for="(item, index) in items" :key="index">
        <v-list-item-content>
          <v-list-item-title v-text="item.title"/>
          <v-list-item-subtitle>
            {{
              $t('notify.text.taskStatus') + ': ' + $t('notify.taskStatus.' + item.taskStatus) + ' / ' +
              $t('notify.text.timeTaskStatus') + ': ' + $t('notify.timeTaskStatus.' + item.timeTaskStatus) + ' / ' +
              $t('notify.text.priority') + ': ' + $t('notify.priority.' + item.priority)
            }}
          </v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action class="d-block">
          <v-btn icon>
            <v-icon v-if="item.notificationType === 'Info'" :color="!item.wasReadN ? 'primary' : 'grey'"
                    class="lighten-1">mdi-information
            </v-icon>
            <v-icon v-if="item.notificationType === 'Alert'" :color="!item.wasReadN ? 'error' : 'grey'"
                    class="lighten-1">mdi-alert
            </v-icon>
          </v-btn>
          <v-btn icon @click="removeNotify(item)">
            <v-icon>mdi-close-circle-outline</v-icon>
          </v-btn>
        </v-list-item-action>
      </v-list-item>
      <v-list-item dense @click="removeNotifyAl()">
        <v-list-item-content class="text-center">
          <v-list-item-title>
            <v-btn icon>
              <v-icon>mdi-playlist-remove</v-icon>
            </v-btn>
            {{ $t('notify.text.clearAll') }}
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script>
import * as SockJS from 'sockjs-client';
import * as Stomp from 'stompjs';

import {mapGetters} from 'vuex';
import NotifyService from '@/services/NotifyService';

export default {
  name: 'Notify',
  data: () => ({
    url: process.env.VUE_APP_BACK_API,
    token: localStorage.getItem('token'),
    items: [],
    rolWrite: false,
    newNotify: false,
    count: 0,
    client: {}
  }),
  created() {
    this.openWS();
  },
  methods: {
    openWS() {
      this.client = Stomp.over(new SockJS(`${this.url}/spa-websocket`));
      this.client.debug = null;
      this.client.connect({}, (frame) => {
        this.client.subscribe(`/notification/user/${this.username}`, (message) => {
              const result = [];
              JSON.parse(message.body).map((n) => {
                const tmp = {
                  ...n.projectTask,
                  idNotify: n.id,
                  notificationType: n.notificationType,
                  taskStatusN: n.taskStatus,
                  wasReadN: n.wasRead,
                  showN: n.show,
                };

                if (tmp.showN) {
                  result.push(tmp);
                }
                if (!n.wasRead) {
                  this.newNotify = true;
                }
              });

              this.count = result.filter((f) => f.showN).length;
              this.items = result;
            }
        );
      });
    },
    changeNotify() {
      this.newNotify = false;
      const list = [];
      this.items.map((n) => {
        if (!n.wasReadN) {
          n.wasReadN = true;
          list.push({idNotify: n.idNotify});
        }
      });
      if (list.length !== 0) {
        NotifyService.edit(list);
      }
    },
    removeNotify(item) {
      NotifyService.delete(item.idNotify);
    },
    removeNotifyAl() {
      const list = [];
      this.items.map((n) => list.push({idNotify: n.idNotify}));
      if (list.length !== 0) {
        NotifyService.deleteAll(list);
      }
    }
  },
  computed: {
    ...mapGetters({
      roles: 'login/roles',
      username: 'login/username',
    }),
    notifyHeight: () => (window.innerHeight / 1.5) + 'px'
  }
};
</script>
