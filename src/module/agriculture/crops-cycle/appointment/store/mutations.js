import * as _ from 'lodash';
import * as types from './mutations-type.js';

export default {
    [types.SET_APPOINTMENT_LIST](state, data) {
        state.appointmentListDialog = true;
        state.title = data.title;
        state.projectTask = data;
        state.appointmentList = data.taskAppointmentList;
        state.itemBill = state.projectTask.itemList.map((m) => ({idBill: m.id, ...m.item}));
        state.itemDiff = _.differenceBy(this.getters['items/itemsList'], state.itemBill, 'id');
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.editOrAdd = false;
        state.addButton = true;
        state.projectTaskEquipmentRequired = [];
        state.projectTaskMaterialProduced = [];
        state.projectTaskMaterialRequired = [];
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
        const group = _.groupBy(data.data.materialAppointmentList, 'materialType');
        state.projectTaskEquipmentRequired = group['Equipments'] ? group['Equipments'] : [];
        state.projectTaskMaterialProduced = group['Produced'] ? group['Produced'] : [];
        state.projectTaskMaterialRequired = group['Supplies'] ? group['Supplies'] : [];
    },
    [types.ADD_APPOINTMENT_LIST](state, data) {
        state.appointmentList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.tabs = 0;
        state.projectTaskEquipmentRequired = [];
        state.projectTaskMaterialProduced = [];
        state.projectTaskMaterialRequired = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_APPOINTMENT_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.appointmentList.findIndex(o => o.id === data.id);
        const editedItem = {...state.appointmentList[itemIndex], ...data};
        state.appointmentList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        state.tabs = 0;
        state.projectTaskEquipmentRequired = [];
        state.projectTaskMaterialProduced = [];
        state.projectTaskMaterialRequired = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_APPOINTMENT_ITEM](state, data) {
        state.appointmentList = state.appointmentList.filter(o => o.id !== data.id);
        this.dispatch('general/hideLoading');
    },
    [types.CLOSE_APPOINTMENT](state) {
        this.commit('projectsTask/UPDATE_APPOINTMENT_LIST', {
            id: state.projectTask.id,
            taskAppointmentList: state.appointmentList
        });
        state.tabs = 0;
        state.appointmentListDialog = false;
        this.commit('appointment/RESET');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.appointmentList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.appointmentList[itemIndex], ...oldState};
            state.appointmentList.splice(itemIndex, 1, editedItem);
        }
        state.tabs = 0;
        state.itemSelected = {...state.defaultItem};
        state.projectTaskEquipmentRequired = [];
        state.projectTaskMaterialProduced = [];
        state.projectTaskMaterialRequired = [];
    },
    /**Materials Mutations***/
    [types.CHANGE_TABS](state, data) {
        state.tabs = data.value;
    },
    [types.SET_ITEM_MATERIAL_SELECTED](state, data) {
        state.materialAppointment = data.data;
    },
    [types.SET_EDIT_OR_ADD_MATERIAL](state, data) {
        state.editOrAddMaterial = data;
        state.addButtonMAterial = false;
    },
    [types.ADD_MATERIALS](state, data) {
        data.materialType === 'Equipments' ?
            state.projectTaskEquipmentRequired.push(data) :
            data.materialType === 'Supplies' ?
                state.projectTaskMaterialRequired.push(data) :
                state.projectTaskMaterialProduced.push(data);
        state.editOrAddMaterial = false;
        state.materialAppointment = {...state.materialAppointmentDefault};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_MATERIALS](state, data) {
        state.editOrAddMaterial = false;
        const itemIndex = state.appointmentList.findIndex(o => o.id === data.id);
        const editedItem = {...state.appointmentList[itemIndex], ...data};
        state.appointmentList.splice(itemIndex, 1, editedItem);
        state.materialAppointment = {...state.materialAppointmentDefault};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_MATERIALS](state, data) {
        data.materialType === 'Equipments' ?
            state.projectTaskEquipmentRequired = state.projectTaskEquipmentRequired.filter(o => o.id !== data.id) :
            data.materialType === 'Supplies' ?
                state.projectTaskMaterialRequired = state.projectTaskMaterialRequired.filter(o => o.id !== data.id) :
                state.projectTaskMaterialProduced = state.projectTaskMaterialProduced.filter(o => o.id !== data.id);
        this.dispatch('general/hideLoading');
    },
    addOrEditMaterial(state) {
        state.editOrAddMaterial = !state.editOrAddMaterial;
        state.addButtonMaterial = true;
    },
    cancelMaterial(state, oldState) {
        state.editOrAddMaterial = false;
        if (oldState.id) {
            const itemIndex = state.itemSelected.materialAppointmentList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.itemSelected.materialAppointmentList[itemIndex], ...oldState};
            state.itemSelected.materialAppointmentList.splice(itemIndex, 1, editedItem);
        }
        state.materialAppointment = {...state.materialAppointmentDefault};
    },
}
