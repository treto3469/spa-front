import ItemGroupService from '@/services/ItemGroupService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListItemGroup({commit}) {
        try {
            const {data} = await ItemGroupService.listAll();
            commit(types.SET_ITEMGROUP_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.listError'), type: 'error'});
            }
        }
    },
    async createItemGroup({commit}, data) {
        delete data.id;
        ItemGroupService.create(data)
            .then((resp) => {
                commit(types.ADD_ITEMGROUP_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.saveError'), type: 'error'});
            }
        });
    },
    async editItemGroup({commit}, data) {
        ItemGroupService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ITEMGROUP_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteItemGroup({commit}, id) {
        try {
            const {data} = await ItemGroupService.delete(id);
            commit(types.DELETE_ITEMGROUP_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('itemGroup.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
