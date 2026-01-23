import AddressService from '@/services/AddressService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListAddress({commit}) {
        try {
            const {data} = await AddressService.listAll();
            commit(types.SET_ADDRESS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.listError'), type: 'error'});
            }
        }
    },
    async createAddress({commit}, data) {
        delete data.id;
        AddressService.create(data)
            .then((resp) => {
                commit(types.ADD_ADDRESS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.saveError'), type: 'error'});
            }
        });
    },
    async editAddress({commit}, data) {
        AddressService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ADDRESS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteAddress({commit}, id) {
        try {
            const {data} = await AddressService.delete(id);
            commit(types.DELETE_ADDRESS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('address.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('address.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
