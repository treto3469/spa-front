import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import SoilTextureService from '@/services/SoilTextureService';

export default {
    async fetchListSoilTexture({commit}) {
        try {
            const {data} = await SoilTextureService.listAll();
            commit(types.SET_SOIL_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilTexture.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createSoilTexture({commit, state}) {
        delete state.itemSelected.id;
        SoilTextureService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_SOIL_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('soilTexture.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilTexture.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editSoilTexture({commit, state}) {
        SoilTextureService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_SOIL_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('soilTexture.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilTexture.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteSoilTexture({commit}, id) {
        try {
            const {data} = await SoilTextureService.delete(id);
            commit(types.DELETE_SOIL_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('soilTexture.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilTexture.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteFile({state, commit}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await SoilTextureService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_FILE_SOIL_ITEM);
            this.dispatch('general/showNotify', {text: i18n.t('soilTexture.notification.attachment')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('soilTexture.notification.errorAttachment'),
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
