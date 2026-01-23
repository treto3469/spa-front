import ItemPriceService from '@/services/ItemPriceService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListItemPrice({commit}) {
        try {
            const {data} = await ItemPriceService.listAll();
            commit(types.SET_ITEMPRICE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.listError'), type: 'error'});
            }
        }
    },
    async createItemPrice({commit}, data) {
        delete data.id;
        ItemPriceService.create(data)
            .then((resp) => {
                commit(types.ADD_ITEMPRICE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.saveError'), type: 'error'});
            }
        });
    },
    async editItemPrice({commit}, data) {
        ItemPriceService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ITEMPRICE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteItemPrice({commit}, id) {
        try {
            const {data} = await ItemPriceService.delete(id);
            commit(types.DELETE_ITEMPRICE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemPrice.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
