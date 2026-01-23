import PlagueStatusService from '@/services/PlagueStatusService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListPlagueStatus({commit}, data) {
        commit(types.SET_PLAGUESTATUS_LIST, data)
    },
    async createPlagueStatus({commit, state}) {
        delete state.itemSelected.id;
        PlagueStatusService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_PLAGUESTATUS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueStatus.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueStatus.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPlagueStatus({commit, state}) {
        PlagueStatusService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_PLAGUESTATUS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueStatus.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueStatus.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePlagueStatus({commit}, id) {
        try {
            const {data} = await PlagueStatusService.delete(id);
            commit(types.DELETE_PLAGUESTATUS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('plagueStatus.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueStatus.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteImage({commit, state}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await PlagueStatusService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_PLAGUESTATUS_IMAGEN_ITEM);
        } catch (error) {
            this.dispatch('general/hideLoading');
        }
    },
    reset({commit}) {
        commit(types.RESET)
    }
}
