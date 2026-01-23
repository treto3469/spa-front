import PlanBillMaterialService from '@/services/PlanBillMaterialService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async createBillMaterials({commit}, data) {
        delete data.id;
        if (data.projectTask) {
            PlanBillMaterialService.create(data)
                .then((resp) => {
                    commit(types.ADD_BILL_MATERIAL_LIST, resp.data);
                    this.dispatch('general/showNotify', {text: i18n.t('projectsBill.notification.save')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('projectsBill.notification.saveError'),
                        type: 'error'
                    });
                }
            });
        } else {
            data.idT = Math.random();
            commit(types.ADD_BILL_MATERIAL_LIST, data);
            this.dispatch('general/showNotify', {text: i18n.t('projectsBill.notification.save')});
        }
    },
    async editBillMaterials({commit}, data) {
        if (data.projectTask) {
            PlanBillMaterialService.edit(data)
                .then((resp) => {
                    commit(types.EDIT_BILL_MATERIAL_ITEM, resp.data);
                    this.dispatch('general/showNotify', {text: i18n.t('projectsBill.notification.edit')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('projectsBill.notification.editError'),
                        type: 'error'
                    });
                }
            });
        } else {
            commit(types.EDIT_BILL_MATERIAL_ITEM, data);
            this.dispatch('general/showNotify', {text: i18n.t('projectsBill.notification.edit')});
        }
    },
    async deleteBillMaterials({commit}, item) {
        try {
            if (item.projectTask) {
                const {data} = await PlanBillMaterialService.delete(item.id);
                commit(types.DELETE_BILL_MATERIAL_ITEM, item, 'id');
            } else {
                commit(types.DELETE_BILL_MATERIAL_ITEM, item, 'idT');
            }
            this.dispatch('general/showNotify', {text: i18n.t('projectsBill.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('projectsBill.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    },
    closeBillsMaterials({commit}) {
        commit(types.CLOSE_BILLS_MATERIALS);
    }
}
