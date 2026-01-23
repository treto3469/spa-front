import BiService from '@/services/BiService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async getToken({commit}) {
        try {
            const {data} = await BiService.getToken();
            commit(types.GET_TOKEN, data);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('bi.notification.tokenError'), type: 'error'});
        }
    }
}
