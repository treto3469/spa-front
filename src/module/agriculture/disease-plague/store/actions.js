import * as types from './mutations-type.js';
import CropCycleService from '@/services/CropCycleService';
import i18n from '@/plugins/i18n';

export default {
    fetchListMapDiseasePlague({commit}, [disease, plague]) {
        commit(types.DISEASE, disease);
        commit(types.PLAGUE, plague);
    },
    reset({commit}) {
        commit(types.RESET);
    },
    resetItem({commit}) {
        commit(types.RESETITEM);
    },
    diseaseVariantCropCycle({commit}, report) {
        CropCycleService.addDiseaseVariant(report)
            .then((resp) => {
                this.dispatch('general/showNotify', {text: i18n.t('diseasePlague.notification.addReport')});
                this.dispatch('cropCycle/fetchListCropCycle');
                this.dispatch('general/hideLoading');
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseasePlague.notification.reportError'),
                    type: 'error'
                });
            }
        });
    },
    plagueVariantCropCycle({commit}, report) {
        CropCycleService.addPlagueVariant(report)
            .then((resp) => {
                this.dispatch('general/showNotify', {text: i18n.t('diseasePlague.notification.addReport')});
                this.dispatch('cropCycle/fetchListCropCycle');
                this.dispatch('general/hideLoading');
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseasePlague.notification.reportError'),
                    type: 'error'
                });
            }
        });
    },
    updateDiseaseVariant({commit}, data) {
        CropCycleService.updateDiseaseVariant(data)
            .then((resp) => {
                this.dispatch('general/showNotify', {text: i18n.t('diseasePlague.notification.addReport')});
                this.dispatch('cropCycle/fetchListCropCycle');
                this.dispatch('general/hideLoading');
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseasePlague.notification.reportError'),
                    type: 'error'
                });
            }
        });
    },
    updatePlagueVariant({commit}, data) {
        CropCycleService.updatePlagueVariant(data)
            .then((resp) => {
                this.dispatch('general/showNotify', {text: i18n.t('diseasePlague.notification.addReport')});
                this.dispatch('cropCycle/fetchListCropCycle');
                this.dispatch('general/hideLoading');
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('diseasePlague.notification.reportError'),
                    type: 'error'
                });
            }
        });
    }
}
