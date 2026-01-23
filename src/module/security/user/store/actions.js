import UserService from '@/services/UserService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListUser({commit}) {
        try {
            const {data} = await UserService.listAll();
            commit(types.SET_USER_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.listError'), type: 'error'});
            }
        }
    },
    async createUser({commit}, data) {
        delete data.id;
        UserService.create(data)
            .then((resp) => {
                commit(types.ADD_USER_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.saveError'), type: 'error'});
            }
        });
    },
    async editUser({commit}, data) {
        UserService.edit(data)
            .then((resp) => {
                commit(types.EDIT_USER_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteUser({commit}, id) {
        try {
            const {data} = await UserService.delete(id);
            commit(types.DELETE_USER_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('user.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('user.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
