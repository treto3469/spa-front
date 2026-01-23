import AgricultureCriteriaService from '@/services/AgricultureCriteriaService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListAgricultureCriteria({commit}) {
        try {
            const {data} = await AgricultureCriteriaService.listAll();
            commit(types.SET_AGRICULTURE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('agricultureCriteria.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createAgricultureCriteria({commit}, data) {
        delete data.id;
        AgricultureCriteriaService.create(data)
            .then((resp) => {
                commit(types.ADD_AGRICULTURE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('agricultureCriteria.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('agricultureCriteria.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editAgricultureCriteria({commit}, data) {
        AgricultureCriteriaService.edit(data)
            .then((resp) => {
                commit(types.EDIT_AGRICULTURE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('agricultureCriteria.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('agricultureCriteria.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteAgricultureCriteria({commit}, id) {
        try {
            const {data} = await AgricultureCriteriaService.delete(id);
            commit(types.DELETE_AGRICULTURE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('agricultureCriteria.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('agricultureCriteria.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
