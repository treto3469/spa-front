import * as types from './mutations-type.js';

export default {
    [types.SET_DISEASECROP_LIST](state, data) {
        state.diseaseCropList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.diseaseCropList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_DISEASECROP_LIST](state, data) {
        state.diseaseCropList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
    },
    [types.EDIT_DISEASECROP_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.diseaseCropList.findIndex(o => o.id === data.id);
        const editedItem = {...state.diseaseCropList[itemIndex], ...data};
        state.diseaseCropList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
    },
    [types.DELETE_DISEASECROP_ITEM](state, data) {
        state.diseaseCropList = state.diseaseCropList.filter(o => o.id !== data);
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.diseaseCropList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.diseaseCropList[itemIndex], ...oldState};
            state.diseaseCropList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
