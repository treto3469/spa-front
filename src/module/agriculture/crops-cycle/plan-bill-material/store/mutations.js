import * as types from './mutations-type.js';

export default {
    [types.SET_BILL_MATERIAL_LIST](state, data) {
        state.project = data;
        state.projectTaskEquipmentRequired = data.itemList.filter((f) => f.materialType === 'Equipments');
        state.projectTaskMaterialProduced = data.itemList.filter((f) => f.materialType === 'Produced');
        state.projectTaskMaterialRequired = data.itemList.filter((f) => f.materialType === 'Supplies');
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.project = null;
        state.editOrAdd = false;
        state.addButton = true;
        state.projectTaskEquipmentRequired = [];
        state.projectTaskMaterialProduced = [];
        state.projectTaskMaterialRequired = [];
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_BILL_MATERIAL_LIST](state, data) {
        data.materialType === 'Equipments' ?
            state.projectTaskEquipmentRequired.push(data) :
            data.materialType === 'Supplies' ?
                state.projectTaskMaterialRequired.push(data) :
                state.projectTaskMaterialProduced.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_BILL_MATERIAL_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_BILL_MATERIAL_ITEM](state, data, prop) {
        data.materialType === 'Equipments' ?
            state.projectTaskEquipmentRequired =
                state.projectTaskEquipmentRequired.filter(o => o[prop] !== data[prop]) :
            data.materialType === 'Supplies' ?
                state.projectTaskMaterialRequired =
                    state.projectTaskMaterialRequired.filter(o => o[prop] !== data[prop]) :
                state.projectTaskMaterialProduced =
                    state.projectTaskMaterialProduced.filter(o => o[prop] !== data[prop]);
        this.dispatch('general/hideLoading');
    },
    [types.CLOSE_BILLS_MATERIALS](state) {
        this.commit('projectsTask/UPDATE_BILLS_MATERIALS', {
            id: state.project ? state.project.id : null,
            equipmentRequiredList: state.projectTaskEquipmentRequired,
            materialProducedList: state.projectTaskMaterialProduced,
            materialRequiredList: state.projectTaskMaterialRequired,
        });
        state.tabs = 0;
        this.commit('projectsBill/RESET');
    },
    [types.CHANGE_TABS](state, data) {
        state.tabs = data.value;
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            if (oldState.materialType === 'Equipments') {
                const itemIndex = state.projectTaskEquipmentRequired.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.projectTaskEquipmentRequired[itemIndex], ...oldState};
                state.projectTaskEquipmentRequired.splice(itemIndex, 1, editedItem);
            } else if (oldState.materialType === 'Supplies') {
                const itemIndex = state.projectTaskMaterialRequired.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.projectTaskMaterialRequired[itemIndex], ...oldState};
                state.projectTaskMaterialRequired.splice(itemIndex, 1, editedItem);
            } else {
                const itemIndex = state.projectTaskMaterialProduced.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.projectTaskMaterialProduced[itemIndex], ...oldState};
                state.projectTaskMaterialProduced.splice(itemIndex, 1, editedItem);
            }
        }
        state.itemSelected = {...state.defaultItem};
    }
}
