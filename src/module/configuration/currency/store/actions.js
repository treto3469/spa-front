import CurrencyService from '@/services/CurrencyService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListCurrency({commit}) {
        try {
            const {data} = await CurrencyService.listAll();
            commit(types.SET_CURRENCY_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.listError'), type: 'error'});
            }
        }
    },
    async createCurrency({commit}, data) {
        delete data.id;
        CurrencyService.create(data)
            .then((resp) => {
                commit(types.ADD_CURRENCY_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.saveError'), type: 'error'});
            }
        });
    },
    async editCurrency({commit}, data) {
        CurrencyService.edit(data)
            .then((resp) => {
                commit(types.EDIT_CURRENCY_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteCurrency({commit}, id) {
        try {
            const {data} = await CurrencyService.delete(id);
            commit(types.DELETE_CURRENCY_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('currency.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('currency.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
