import * as types from './mutations-type.js';

export default {
    [types.SET_USER_LIST](state, data) {
        state.userList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.userList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        const date = new Date();
        date.setFullYear(date.getFullYear() - 15);
        state.itemSelected.birthDate = date.toISOString();
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_USER_LIST](state, data) {
        state.userList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_USER_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_USER_ITEM](state, data) {
        state.userList = state.userList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.userList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.userList[itemIndex], ...oldState};
            state.userList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
