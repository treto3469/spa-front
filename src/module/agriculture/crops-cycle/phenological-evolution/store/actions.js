import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import PhenologicalEvolutionService from '@/services/PhenologicalEvolutionService';

export default {
    async fetchListPhenologicalEvolution({commit}) {
        try {
            const {data} = await PhenologicalEvolutionService.listAll();
            commit(types.SET_PHENOLOGICAL_EVOLUTION_LIST, data);
        } catch (error) {
            if (error.message !== 'cancelRequest')
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenologicalEvolution.notification.listError'),
                    type: 'error'
                });
        }
    },
    async createPhenologicalEvolution({commit}, data) {
        delete data.id;
        PhenologicalEvolutionService.create(data)
            .then((resp) => {
                commit(types.ADD_PHENOLOGICAL_EVOLUTION_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('phenologicalEvolution.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenologicalEvolution.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editPhenologicalEvolution({commit}, data) {
        PhenologicalEvolutionService.edit({...data, location : data.location[0]})
            .then((resp) => {
                commit(types.EDIT_PHENOLOGICAL_EVOLUTION_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('phenologicalEvolution.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenologicalEvolution.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deletePhenologicalEvolution({commit}, id) {
        try {
            const {data} = await PhenologicalEvolutionService.delete(id);
            commit(types.DELETE_PHENOLOGICAL_EVOLUTION_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('phenologicalEvolution.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('phenologicalEvolution.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
