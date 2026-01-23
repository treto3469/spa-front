import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import PlantAnalysisService from '@/services/PlantAnalysisService';

export default {
    async fetchListPlantAnalysis({commit}) {
        try {
            const {data} = await PlantAnalysisService.listAll();
            commit(types.SET_PLANT_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plantAnalysis.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createPlantAnalysis({commit, state}) {
        delete state.itemSelected.id;
        PlantAnalysisService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_PLANT_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plantAnalysis.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plantAnalysis.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPlantAnalysis({commit, state}) {
        PlantAnalysisService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_PLANT_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plantAnalysis.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plantAnalysis.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePlantAnalysis({commit}, id) {
        try {
            const {data} = await PlantAnalysisService.delete(id);
            commit(types.DELETE_PLANT_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('plantAnalysis.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plantAnalysis.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteFile({state, commit}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await PlantAnalysisService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_FILE_PLANT_ITEM);
            this.dispatch('general/showNotify', {text: i18n.t('plantAnalysis.notification.attachment')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plantAnalysis.notification.errorAttachment'),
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
