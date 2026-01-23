import * as types from './mutations-type.js';

export default {
    [types.SET_DISEASE_CASUAL_LIST](state, data) {
        state.diseaseCasualList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.diseaseCasualList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_DISEASE_CASUAL_LIST](state, data) {
        state.diseaseCasualList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_DISEASE_CASUAL_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.diseaseCasualList.findIndex(o => o.id === data.id);
        const editedItem = {...state.diseaseCasualList[itemIndex], ...data};
        state.diseaseCasualList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_DISEASE_CASUAL_ITEM](state, data) {
        state.diseaseCasualList = state.diseaseCasualList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    casualListDialog(state) {
        state.casualList = !state.casualList;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.diseaseCasualList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.diseaseCasualList[itemIndex], ...oldState};
            state.diseaseCasualList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
