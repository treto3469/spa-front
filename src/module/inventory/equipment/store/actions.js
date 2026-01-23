import EquipmentGroupService from '@/services/EquipmentGroupService';
import EquipmentModelService from '@/services/EquipmentModelService';
import EquipmentTypeService from '@/services/EquipmentTypeService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListEquipmentModel({commit}) {
        try {
            const {data} = await EquipmentModelService.listAll();
            commit(types.SET_EQUIPMENT_LIST, [data, 1])
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.listErrorM'), type: 'error'});
            }
        }
    },
    async fetchListEquipmentType({commit}) {
        try {
            const {data} = await EquipmentTypeService.listAll();
            commit(types.SET_EQUIPMENT_LIST, [data, 2])
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.listErrorT'), type: 'error'});
            }
        }
    },
    async fetchListEquipmentGroup({commit}) {
        try {
            const {data} = await EquipmentGroupService.listAll();
            commit(types.SET_EQUIPMENT_LIST, [data, 3])
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.listErrorG'), type: 'error'});
            }
        }
    },
    async createEquipment({commit, state}) {
        delete state.itemSelected.id;
        if (parseInt(state.itemSelected.tab) === 1) {
            EquipmentModelService.create(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 1;
                    commit(types.ADD_EQUIPMENT_LIST, [resp.data, 1]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.saveM')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.saveErrorM'),
                        type: 'error'
                    });
                }
            });
        } else if (parseInt(state.itemSelected.tab) === 2) {
            EquipmentTypeService.create(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 2;
                    commit(types.ADD_EQUIPMENT_LIST, [resp.data, 2]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.saveT')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.saveErrorT'),
                        type: 'error'
                    });
                }
            });
        } else if (parseInt(state.itemSelected.tab) === 3) {
            EquipmentGroupService.create(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 3;
                    commit(types.ADD_EQUIPMENT_LIST, [resp.data, 3]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.saveG')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.saveErrorG'),
                        type: 'error'
                    });
                }
            });
        }
    },
    async editEquipment({commit, state}) {
        if (parseInt(state.itemSelected.tab) === 1) {
            EquipmentModelService.edit(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 1;
                    commit(types.EDIT_EQUIPMENT_ITEM, [resp.data, 1]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.editM')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.editErrorM'),
                        type: 'error'
                    });
                }
            });
        } else if (parseInt(state.itemSelected.tab) === 2) {
            EquipmentTypeService.edit(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 2;
                    commit(types.EDIT_EQUIPMENT_ITEM, [resp.data, 2]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.editT')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.editErrorT'),
                        type: 'error'
                    });
                }
            });
        } else if (parseInt(state.itemSelected.tab) === 3) {
            EquipmentGroupService.edit(state.itemSelected)
                .then((resp) => {
                    resp.data.tab = 3;
                    commit(types.EDIT_EQUIPMENT_ITEM, [resp.data, 3]);
                    this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.editG')});
                }).catch((error) => {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.editErrorG'),
                        type: 'error'
                    });
                }
            });
        }
    },
    async deleteEquipment({commit, state}, item) {
        if (item.tab === 1) {
            try {
                const {data} = await EquipmentModelService.delete(item.id);
                commit(types.DELETE_EQUIPMENT_ITEM, [item.id, 1]);
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.errorM')});
            } catch (error) {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.errorErrorM'),
                        type: 'error'
                    });
                }
            }
        } else if (item.tab === 2) {
            try {
                const {data} = await EquipmentTypeService.delete(item.id);
                commit(types.DELETE_EQUIPMENT_ITEM, [item.id, 2]);
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.errorT')});
            } catch (error) {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.errorErrorT'),
                        type: 'error'
                    });
                }
            }
        } else if (item.tab === 3) {
            try {
                const {data} = await EquipmentGroupService.delete(item.id);
                commit(types.DELETE_EQUIPMENT_ITEM, [item.id, 3]);
                this.dispatch('general/showNotify', {text: i18n.t('equipment.notification.errorG')});
            } catch (error) {
                if (error.message !== 'cancelRequest') {
                    this.dispatch('general/hideLoading');
                    this.dispatch('general/showNotify', {
                        text: i18n.t('equipment.notification.errorErrorG'),
                        type: 'error'
                    });
                }
            }
        }
    },
    reset({commit}) {
        commit(types.RESET)
    }
}
