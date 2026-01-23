import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import WaterAnalysisService from '@/services/WaterAnalysisService';

export default {
    async fetchListWaterAnalysis({commit}) {
        try {
            const {data} = await WaterAnalysisService.listAll();
            commit(types.SET_WATER_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('waterAnalysis.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createWaterAnalysis({commit, state}) {
        delete state.itemSelected.id;
        WaterAnalysisService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_WATER_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('waterAnalysis.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('waterAnalysis.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editWaterAnalysis({commit, state}) {
        WaterAnalysisService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_WATER_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('waterAnalysis.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('waterAnalysis.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteWaterAnalysis({commit}, id) {
        try {
            const {data} = await WaterAnalysisService.delete(id);
            commit(types.DELETE_WATER_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('waterAnalysis.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('waterAnalysis.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteFile({state, commit}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await WaterAnalysisService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_FILE_WATER_ITEM);
            this.dispatch('general/showNotify', {text: i18n.t('waterAnalysis.notification.attachment')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('waterAnalysis.notification.errorAttachment'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET)
    },
    deleteCriteria({commit}, data) {
        commit(types.DELETE_CRITERIA, data)
    },
    editCriteria({commit}, data) {
        commit(types.EDIT_CRITERIA, data)
    },
    addCriteria({commit}, data) {
        commit(types.ADD_CRITERIA, data)
    },
    resetCriteria({commit}) {
        commit(types.RESET_CRITERIA)
    }
}
