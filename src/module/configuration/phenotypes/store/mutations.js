import * as types from './mutations-type.js';

export default {
    [types.SET_PHENOTYPES_LIST](state, data) {
        state.listPhenotypes = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.listPhenotypes = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = JSON.parse(JSON.stringify(state.defaultItem));
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PHENOTYPES_LIST](state, data) {
        state.listPhenotypes.push(data);
        state.editOrAdd = false;
        state.itemSelected = JSON.parse(JSON.stringify(state.defaultItem));
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PHENOTYPES_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = JSON.parse(JSON.stringify(state.defaultItem));
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PHENOTYPES_ITEM](state, data) {
        state.listPhenotypes = state.listPhenotypes.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.listPhenotypes.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.listPhenotypes[itemIndex], ...oldState};
            state.listPhenotypes.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = JSON.parse(JSON.stringify(state.defaultItem));
    }
}
