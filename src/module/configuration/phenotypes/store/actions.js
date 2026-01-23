import PhenotypesService from '@/services/PhenotypesService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListPhenotypes({commit}) {
        try {
            const {data} = await PhenotypesService.listAll();
            commit(types.SET_PHENOTYPES_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenotypes.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createPhenotypes({commit}, data) {
        delete data.id;
        PhenotypesService.create(data)
            .then((resp) => {
                commit(types.ADD_PHENOTYPES_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('phenotypes.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenotypes.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPhenotypes({commit}, data) {
        PhenotypesService.edit(data)
            .then((resp) => {
                commit(types.EDIT_PHENOTYPES_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('phenotypes.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenotypes.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePhenotypes({commit}, id) {
        try {
            const {data} = await PhenotypesService.delete(id);
            commit(types.DELETE_PHENOTYPES_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('phenotypes.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenotypes.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
