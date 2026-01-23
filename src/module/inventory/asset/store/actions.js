import AssetService from '@/services/AssetService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListAsset({commit}) {
        try {
            const {data} = await AssetService.listAll();
            commit(types.SET_ASSET_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.listError'), type: 'error'});
            }
        }
    },
    async createAsset({commit}, data) {
        delete data.id;
        AssetService.create(data)
            .then((resp) => {
                commit(types.ADD_ASSET_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.saveError'), type: 'error'});
            }
        });
    },
    async editAsset({commit}, data) {
        AssetService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ASSET_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteAsset({commit}, id) {
        try {
            const {data} = await AssetService.delete(id);
            commit(types.DELETE_ASSET_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('asset.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('asset.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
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
