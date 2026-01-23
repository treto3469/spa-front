import * as types from './mutations-type.js';

export default {
    [types.SET_MAINTENANCE_LIST](state, data) {
        state.maintenanceList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.maintenanceList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_MAINTENANCE_LIST](state, data) {
        state.maintenanceList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_MAINTENANCE_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_MAINTENANCE_ITEM](state, data) {
        state.maintenanceList = state.maintenanceList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.maintenanceList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.maintenanceList[itemIndex], ...oldState};
            state.maintenanceList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
