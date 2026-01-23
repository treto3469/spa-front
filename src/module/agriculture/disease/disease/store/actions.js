import DiseaseService from '@/services/DiseaseService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchListDisease({commit}) {
        try {
            const {data} = await DiseaseService.listAll();
            commit(types.SET_DISEASE_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.listError'), type: 'error'});
            }
        }
    },
    async createDisease({commit}, data) {
        delete data.id;
        data.treatmentPeriod = Math.max(...data.agricultureTaskList.map(o => o.endDay));
        DiseaseService.create(data)
            .then((resp) => {
                commit(types.ADD_DISEASE_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.saveError'), type: 'error'});
            }
        });
    },
    async editDisease({commit, state}, data) {
        data.treatmentPeriod = Math.max(...data.agricultureTaskList.map(o => o.endDay));
        DiseaseService.edit(data)
            .then((resp) => {
                commit(types.EDIT_DISEASE_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteDisease({commit}, id) {
        try {
            const {data} = await DiseaseService.delete(id);
            commit(types.DELETE_DISEASE_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('disease.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('disease.notification.errorError'), type: 'error'});
            }
        }
    },
    async deleteImage({commit, state}) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await DiseaseService.deleteAttachment(state.itemSelected.id);
            commit(types.DELETE_DISEASE_IMAGE_ITEM);
        } catch (error) {
            this.dispatch('general/hideLoading');
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
