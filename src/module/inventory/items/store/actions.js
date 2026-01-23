import ItemsService from '@/services/ItemsService';
import MapService from '@/services/MapService';

import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListItems({commit}) {
        try {
            const {data} = await ItemsService.listAll();
            commit(types.SET_ITEMS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.listError'), type: 'error'});
            }
        }
    },
    async fetchInventoryList({commit}) {
        try {
            const {data} = await ItemsService.inventoryList();
            commit(types.SET_INVENTORY_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.listError'), type: 'error'});
            }
        }
    },
    async createItems({commit, state}) {
        delete state.itemSelected.id;
        if (!state.itemSelected.endOfLife) {
            delete state.itemSelected.endOfLife;
        }
        ItemsService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_ITEMS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.saveError'), type: 'error'});
            }
        });
    },
    async editItems({commit, state}) {
        ItemsService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_ITEMS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteItems({commit}, id) {
        try {
            const {data} = await ItemsService.delete(id);
            commit(types.DELETE_ITEMS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('items.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('items.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET)
    },
    async fetchListCountry({commit}) {
        try {
            const {data} = await MapService.countryList();
            commit(types.SET_COUNTRY_LIST, data)
        } catch (error) {
            console.error(error)
        }
    }
}
