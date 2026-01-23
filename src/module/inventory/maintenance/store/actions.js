import MaintenanceService from '@/services/MaintenanceService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListMaintenance({commit}) {
        try {
            const {data} = await MaintenanceService.listAll();
            commit(types.SET_MAINTENANCE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('maintenance.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createMaintenance({commit}, data) {
        delete data.id;
        MaintenanceService.create(data)
            .then((resp) => {
                commit(types.ADD_MAINTENANCE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('maintenance.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('maintenance.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editMaintenance({commit}, data) {
        MaintenanceService.edit(data)
            .then((resp) => {
                commit(types.EDIT_MAINTENANCE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('maintenance.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('maintenance.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteMaintenance({commit}, id) {
        try {
            const {data} = await MaintenanceService.delete(id);
            commit(types.DELETE_MAINTENANCE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('maintenance.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('maintenance.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
