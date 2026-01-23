import WarehouseService from '@/services/WarehouseService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListWarehouse({commit}) {
        try {
            const {data} = await WarehouseService.listAll();
            commit(types.SET_WAREHOUSE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.listError'), type: 'error'});
            }
        }
    },
    async createWarehouse({commit}, data) {
        delete data.id;
        WarehouseService.create(data)
            .then((resp) => {
                commit(types.ADD_WAREHOUSE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.saveError'), type: 'error'});
            }
        });
    },
    async editWarehouse({commit}, data) {
        WarehouseService.edit(data)
            .then((resp) => {
                commit(types.EDIT_WAREHOUSE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteWarehouse({commit}, id) {
        try {
            const {data} = await WarehouseService.delete(id);
            commit(types.DELETE_WAREHOUSE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('warehouse.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
