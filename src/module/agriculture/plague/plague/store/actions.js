import PlagueService from '@/services/PlagueService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListPlague({commit}) {
        try {
            const {data} = await PlagueService.listAll();
            commit(types.SET_PLAGUE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.listError'), type: 'error'});
            }
        }
    },
    async createPlague({commit}, data) {
        delete data.id;
        PlagueService.create(data)
            .then((resp) => {
                commit(types.ADD_PLAGUE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.saveError'), type: 'error'});
            }
        });
    },
    async editPlague({commit, state}, data) {
        PlagueService.edit(data)
            .then((resp) => {
                commit(types.EDIT_PLAGUE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.editError'), type: 'error'});
            }
        });
    },
    async deletePlague({commit}, id) {
        try {
            const {data} = await PlagueService.delete(id);
            commit(types.DELETE_PLAGUE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('plague.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('plague.notification.errorError'), type: 'error'});
            }
        }
    },
    async deleteImage({commit, state}) {
        try {
            const {data} = await PlagueService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_PLAGUE_IMAGE_ITEM);
        } catch (error) {
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
