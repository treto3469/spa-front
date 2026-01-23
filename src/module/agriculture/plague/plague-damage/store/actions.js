import PlagueDamageService from '@/services/PlagueDamageService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListPlagueDamage({commit}, data) {
        commit(types.SET_PLAGUEDAMAGE_LIST, data)
    },
    async createPlagueDamage({commit, state}) {
        delete state.itemSelected.id;
        PlagueDamageService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_PLAGUEDAMAGE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueDamage.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamage.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPlagueDamage({commit, state}) {
        PlagueDamageService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_PLAGUEDAMAGE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueDamage.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamage.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePlagueDamage({commit}, id) {
        try {
            const {data} = await PlagueDamageService.delete(id);
            commit(types.DELETE_PLAGUEDAMAGE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('plagueDamage.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamage.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET)
    }
}
