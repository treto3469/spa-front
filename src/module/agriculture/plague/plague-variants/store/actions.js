import PlagueDamageVariantsService from '@/services/PlagueDamageVariantsService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListPlagueDamageVariants({commit}, data) {
        commit(types.SET_PLAGUEVARIANTS_LIST, data)
    },
    async createPlagueDamageVariants({commit, state}) {
        delete state.itemSelected.id;
        PlagueDamageVariantsService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_PLAGUEVARIANTS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueDamageVariants.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamageVariants.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPlagueDamageVariants({commit, state}) {
        PlagueDamageVariantsService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_PLAGUEVARIANTS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('plagueDamageVariants.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamageVariants.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePlagueDamageVariants({commit}, id) {
        try {
            const {data} = await PlagueDamageVariantsService.delete(id);
            commit(types.DELETE_PLAGUEVARIANTS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('plagueDamageVariants.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    async deleteImage({commit, state}, item) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await PlagueDamageVariantsService.deleteImage(state.itemSelected.id, item.id);
            commit(types.DELETE_PLAGUEVARIANTS_IMAGEN_ITEM, item);
        } catch (error) {
            this.dispatch('general/hideLoading');
        }
    },
    reset({commit}) {
        commit(types.RESET)
    },
    async addDiseaseToList({commit}, data) {
        PlagueDamageVariantsService.createDisease(data)
            .then((resp) => {
                commit(types.ADD_PLAGUEVARIANTS_DISEASE_LIST, resp.data);
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        });
    },
    async removeDiseaseToList({commit}, data) {
        PlagueDamageVariantsService.deleteDisease(data)
            .then((resp) => {
                commit(types.DELETE_PLAGUEVARIANTS_DISEASE_ITEM, resp.data);
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('plagueDamageVariants.notification.errorError'),
                    type: 'error'
                });
            }
        });
    }
}
