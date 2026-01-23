import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import FieldTaskService from '@/services/FieldTaskService';

export default {
    async fetchListFieldTask({commit}) {
        try {
            const {data} = await FieldTaskService.listAll();
            commit(types.SET_FIELD_TASK_LIST, data);
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.listError'), type: 'error'});
            }
        }
    },
    async createFieldTask({commit}, data) {
        delete data.id;
        FieldTaskService.create(data)
            .then((resp) => {
                commit(types.ADD_FIELD_TASK_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.saveError'), type: 'error'});
            }
        });
    },
    async editFieldTask({commit}, data) {
        FieldTaskService.edit(data)
            .then((resp) => {
                commit(types.EDIT_FIELD_TASK_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteFieldTask({commit}, id) {
        try {
            const {data} = await FieldTaskService.delete(id);
            commit(types.DELETE_FIELD_TASK_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('fieldTask.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
