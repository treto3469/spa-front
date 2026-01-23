import SoilAnalysisService from '@/services/SoilAnalysisService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListSoilAnalysis({commit}) {
        try {
            const {data} = await SoilAnalysisService.listAll();
            commit(types.SET_SOIL_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilAnalysis.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createSoilAnalysis({commit, state}) {
        delete state.itemSelected.id;
        SoilAnalysisService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_SOIL_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('soilAnalysis.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilAnalysis.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editSoilAnalysis({commit, state}) {
        SoilAnalysisService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_SOIL_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('soilAnalysis.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilAnalysis.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteSoilAnalysis({commit}, id) {
        try {
            const {data} = await SoilAnalysisService.delete(id);
            commit(types.DELETE_SOIL_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('soilAnalysis.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilAnalysis.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteFile({state, commit}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await SoilAnalysisService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_FILE_SOIL_ITEM);
            this.dispatch('general/showNotify', {text: i18n.t('soilAnalysis.notification.attachment')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilAnalysis.notification.errorAttachment'),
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
