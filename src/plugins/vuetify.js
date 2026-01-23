import Vue from 'vue';
import Vuetify, { VSnackbar, VBtn, VIcon } from 'vuetify/lib';
import VuetifyToast from 'vuetify-toast-snackbar';
Vue.use(Vuetify, {
    components: {
        VSnackbar: VSnackbar,
        VBtn: VBtn,
        VIcon: VIcon
    }
});
Vue.use(VuetifyToast);
export default new Vuetify({
    icons: {
        iconfont: 'mdi',
    },
});
//# sourceMappingURL=vuetify.js.map