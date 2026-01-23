import AppointmentService from '@/services/AppointmentService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async createAppointment({commit}, data) {
        delete data.id;
        AppointmentService.create(data)
            .then((resp) => {
                commit(types.ADD_APPOINTMENT_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('appointment.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('appointment.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editAppointment({commit}, data) {
        AppointmentService.edit(data)
            .then((resp) => {
                commit(types.EDIT_APPOINTMENT_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('appointment.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('appointment.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteAppointment({commit}, item) {
        try {
            const {data} = await AppointmentService.delete(item.id);
            commit(types.DELETE_APPOINTMENT_ITEM, item);
            this.dispatch('general/showNotify', {text: i18n.t('appointment.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('appointment.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    },
    closeAppointment({commit}) {
        commit(types.CLOSE_APPOINTMENT);
    },
    addMaterials({commit}, data) {
        commit(types.ADD_MATERIALS, data);
    },
    editMaterials({commit}, data) {
        commit(types.EDIT_MATERIALS, data);
    },
    deleteMaterials({commit}, data) {
        commit(types.DELETE_MATERIALS, data);
    },
    closeMaterials({commit}) {
        commit(types.CLOSE_MATERIALS);
    }
}
