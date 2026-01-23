import DiseaseCasualService from '@/services/DiseaseCasualService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListDiseaseCasual({commit}) {
        try {
            const {data} = await DiseaseCasualService.listAll();
            commit(types.SET_DISEASE_CASUAL_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseCasual.notification.listError'),
                    type: 'error'
                });
            }
        }
    },
    async createDiseaseCasual({commit, state}) {
        delete state.itemSelected.id;
        DiseaseCasualService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_DISEASE_CASUAL_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('diseaseCasual.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseCasual.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editDiseaseCasual({commit, state}) {
        DiseaseCasualService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_DISEASE_CASUAL_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('diseaseCasual.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseCasual.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteDiseaseCasual({commit}, id) {
        try {
            const {data} = await DiseaseCasualService.delete(id);
            commit(types.DELETE_DISEASE_CASUAL_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('diseaseCasual.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseCasual.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET)
    }
}
