import i18n from '@/plugins/i18n';
import * as types from './mutations-type';
import CropsService from '@/services/CropsService';

export default {
    async fetchListCrops({commit}) {
        try {
            const {data} = await CropsService.listAll();
            commit(types.SET_CROPS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.listError'), type: 'error'});
            }
        }
    },
    async createCrops({commit}, data) {
        delete data.id;
        CropsService.create(data)
            .then((resp) => {
                commit(types.ADD_CROPS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.saveError'), type: 'error'});
            }
        });
    },
    async editCrops({commit}, data) {
        CropsService.edit(data)
            .then((resp) => {
                commit(types.EDIT_CROPS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteCrops({commit}, id) {
        try {
            const {data} = await CropsService.delete(id);
            commit(types.DELETE_CROPS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('crops.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('crops.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    },
    deleteVariant({commit}, data) {
        commit(types.DELETE_VARIANT, data)
    },
    editVariant({commit}, data) {
        commit(types.EDIT_VARIANT, data)
    },
    addVariant({commit}, data) {
        commit(types.ADD_VARIANT, data)
    },
    resetVariant({commit}) {
        commit(types.RESET_VARIANT)
    }
}
