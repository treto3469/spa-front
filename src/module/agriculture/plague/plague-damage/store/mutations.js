import * as types from './mutations-type.js';

export default {
    [types.SET_PLAGUEDAMAGE_LIST](state, data) {
        state.plagueDamageList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.plagueDamageList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PLAGUEDAMAGE_LIST](state, data) {
        state.plagueDamageList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PLAGUEDAMAGE_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.plagueDamageList.findIndex(o => o.id === data.id);
        const editedItem = {...state.plagueDamageList[itemIndex], ...data};
        state.plagueDamageList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUEDAMAGE_ITEM](state, data) {
        state.plagueDamageList = state.plagueDamageList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    damageListDialog(state) {
        state.damageList = !state.damageList;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.plagueDamageList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.plagueDamageList[itemIndex], ...oldState};
            state.plagueDamageList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
