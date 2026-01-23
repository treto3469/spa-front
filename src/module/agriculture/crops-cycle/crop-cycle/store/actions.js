import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import CropCycleService from '@/services/CropCycleService';

export default {
    async fetchListCropCycle({commit}) {
        try {
            const {data} = await CropCycleService.listAll();
            commit(types.SET_CYCLES_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest')
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.listError'), type: 'error'});
        }
    },
    async fetchListCropCycleLight({commit}) {
        try {
            const {data} = await CropCycleService.listAllLight();
            commit(types.SET_CYCLES_LIST_LIGHT, data)
        } catch (error) {
            if (error.message !== 'cancelRequest')
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.listError'), type: 'error'});
        }
    },
    async createCropCycle({commit}, data) {
        delete data.id;
        CropCycleService.create(data)
            .then((resp) => {
                commit(types.ADD_CYCLES_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.saveError'), type: 'error'});
            }
        });
    },
    async editCropCycle({commit}, data) {
        CropCycleService.edit(data)
            .then((resp) => {
                commit(types.EDIT_CYCLES_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteCropCycle({commit}, id) {
        try {
            const {data} = await CropCycleService.delete(id);
            commit(types.DELETE_CYCLES_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.errorError'), type: 'error'});
            }
        }
    },
    async updateRealData({commit}, data) {
        CropCycleService.updateRealData(data)
            .then(() => {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.syncData')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('cropCycle.notification.editError'), type: 'error'});
            }
        });
    },
    reset({commit}) {
        commit(types.RESET);
    },
    addLocationVariety({commit}, data) {
        commit(types.ADD_LOCATION_VARIETY, data);
    },
    editLocationVariety({commit}, data) {
        commit(types.EDIT_LOCATION_VARIETY, data);
    },
    deleteLocationVariety({commit}, data) {
        commit(types.DELETE_LOCATION_VARIETY, data);
    },
    resetLocationVariety({commit}, data) {
        commit(types.RESET_LOCATION_VARIETY, data);
    },
}
