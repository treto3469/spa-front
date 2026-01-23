import RoleService from '@/services/RoleService';
import AuthorityService from '@/services/AuthorityService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListRole({commit}) {
        try {
            const {data} = await RoleService.listAll();
            commit(types.SET_ROLE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.listError'), type: 'error'});
            }
        }
    },
    async fetchListAuthority({commit}) {
        try {
            const {data} = await AuthorityService.listAll();
            commit(types.SET_AUTHORITY_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.listError'), type: 'error'});
            }
        }
    },
    async createRole({commit}, data) {
        delete data.id;
        data.roleListAuthority.forEach(r => {
            if (r.write.selected) data.authorityList.push(r.write);
            if (r.read.selected) data.authorityList.push(r.read);
        });
        RoleService.create(data)
            .then((resp) => {
                commit(types.ADD_ROLE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.saveError'), type: 'error'});
            }
        });
    },
    async editRole({commit}, data) {
        data.authorityList = [];
        data.roleListAuthority.forEach(r => {
            if (r.write.selected) data.authorityList.push(r.write);
            if (r.read.selected) data.authorityList.push(r.read);
        });
        RoleService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ROLE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteRole({commit}, id) {
        try {
            const {data} = await RoleService.delete(id);
            commit(types.DELETE_ROLE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('role.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('role.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
