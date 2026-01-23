import * as types from './mutations-type.js';

export default {
    [types.SET_ITEMGROUP_LIST](state, data) {
        state.itemGroupList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.itemGroupList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_ITEMGROUP_LIST](state, data) {
        state.itemGroupList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ITEMGROUP_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ITEMGROUP_ITEM](state, data) {
        state.itemGroupList = state.itemGroupList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.itemGroupList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.itemGroupList[itemIndex], ...oldState};
            state.itemGroupList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
