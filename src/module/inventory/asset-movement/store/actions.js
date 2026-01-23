import AssetMovementService from '@/services/AssetMovementService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListAssetMovement({commit}) {
        try {
            const {data} = await AssetMovementService.listAll();
            commit(types.SET_ASSET_MOVEMENT_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('assetMovement.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createAssetMovement({commit}, data) {
        delete data.id;
        AssetMovementService.create(data)
            .then((resp) => {
                commit(types.ADD_ASSET_MOVEMENT_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('assetMovement.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('assetMovement.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editAssetMovement({commit}, data) {
        AssetMovementService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ASSET_MOVEMENT_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('assetMovement.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('assetMovement.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteAssetMovement({commit}, id) {
        try {
            const {data} = await AssetMovementService.delete(id);
            commit(types.DELETE_ASSET_MOVEMENT_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('assetMovement.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('assetMovement.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
