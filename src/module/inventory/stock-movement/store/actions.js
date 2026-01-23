import StockMovementService from '@/services/StockMovementService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListStockMovement({commit}) {
        try {
            const {data} = await StockMovementService.listAll();
            commit(types.SET_STOCKMOVEMENT_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('stockMovement.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createStockMovement({commit}, data) {
        delete data.id;
        StockMovementService.create(data)
            .then((resp) => {
                commit(types.ADD_STOCKMOVEMENT_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('stockMovement.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('stockMovement.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editStockMovement({commit}, data) {
        StockMovementService.edit(data)
            .then((resp) => {
                commit(types.EDIT_STOCKMOVEMENT_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('stockMovement.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('stockMovement.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteStockMovement({commit}, id) {
        try {
            const {data} = await StockMovementService.delete(id);
            commit(types.DELETE_STOCKMOVEMENT_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('stockMovement.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('stockMovement.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }, deleteCriteria({commit}, data) {
        commit(types.DELETE_CRITERIA, data)
    },
    editCriteria({commit}, data) {
        commit(types.EDIT_CRITERIA, data)
    },
    addCriteria({commit}) {
        commit(types.ADD_CRITERIA)
    },
    resetCriteria({commit}) {
        commit(types.RESET_CRITERIA)
    }
}
