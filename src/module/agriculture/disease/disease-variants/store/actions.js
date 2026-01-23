import DiseaseDamageVariantsService from '@/services/DiseaseDamageVariantsService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListDiseaseDamageVariants({commit}, data) {
        commit(types.SET_DISEASEVARIANTS_LIST, data)
    },
    async createDiseaseDamageVariants({commit, state}) {
        delete state.itemSelected.id;
        DiseaseDamageVariantsService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_DISEASEVARIANTS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('diseaseDamageVariants.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseDamageVariants.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editDiseaseDamageVariants({commit, state}) {
        DiseaseDamageVariantsService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_DISEASEVARIANTS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('diseaseDamageVariants.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseDamageVariants.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteDiseaseDamageVariants({commit}, id) {
        try {
            const {data} = await DiseaseDamageVariantsService.delete(id);
            commit(types.DELETE_DISEASEVARIANTS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('diseaseDamageVariants.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteImage({commit, state}, item) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await DiseaseDamageVariantsService.deleteImage(state.itemSelected.id, item.id);
            commit(types.DELETE_DISEASEVARIANTS_IMAGEN_ITEM, item);
        } catch (error) {
            this.dispatch('general/hideLoading');
        }
    },
    reset({commit}) {
        commit(types.RESET)
    },
    async addPlagueToList({commit}, data) {
        DiseaseDamageVariantsService.createPlague(data)
            .then((resp) => {
                commit(types.ADD_DISEASEVARIANTS_PLAGUE_LIST, resp.data);
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        });
    },
    async removePlagueToList({commit}, data) {
        DiseaseDamageVariantsService.deletePlague(data)
            .then((resp) => {
                commit(types.REMOVE_DISEASEVARIANTS_PLAGUE_LIST, resp.data);
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseaseDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        });
    }
}
