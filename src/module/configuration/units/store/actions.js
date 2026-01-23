import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import UnitsService from '@/services/UnitsService';

export default {
    async fetchListUnits({commit}) {
        try {
            const {data} = await UnitsService.listAll();
            commit(types.SET_UNITS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.listError'), type: 'error'});
            }
        }
    },
    async createUnits({commit}, data) {
        delete data.id;
        UnitsService.create(data)
            .then((resp) => {
                commit(types.ADD_UNITS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.saveError'), type: 'error'});
            }
        });
    },
    async editUnits({commit}, data) {
        UnitsService.edit(data)
            .then((resp) => {
                commit(types.EDIT_UNITS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteUnits({commit}, id) {
        try {
            const {data} = await UnitsService.delete(id);
            commit(types.DELETE_UNITS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('units.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('units.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
