import i18n from '@/plugins/i18n';
import * as types from './mutations-type';
import CropsActivityService from '@/services/CropsActivityService';

export default {
    async fetchListCropsActivity({commit}) {
        try {
            const {data} = await CropsActivityService.listAll();
            commit(types.SET_CROPS_ACTIVITY_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('cropsActivity.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createCropsActivity({commit}, data) {
        delete data.id;
        CropsActivityService.create(data)
            .then((resp) => {
                commit(types.ADD_CROPS_ACTIVITY_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('cropsActivity.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('cropsActivity.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editCropsActivity({commit}, data) {
        CropsActivityService.edit(data)
            .then((resp) => {
                commit(types.EDIT_CROPS_ACTIVITY_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('cropsActivity.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('cropsActivity.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteCropsActivity({commit}, id) {
        try {
            const {data} = await CropsActivityService.delete(id);
            commit(types.DELETE_CROPS_ACTIVITY_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('cropsActivity.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('cropsActivity.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
