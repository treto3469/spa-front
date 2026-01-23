import * as types from './mutations-type.js';

export default {
    [types.SET_AGRICULTURE_LIST](state, data) {
        state.listAgriculture = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.listAgriculture = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {id: '', name: '', criteriaTypeList: []};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_AGRICULTURE_LIST](state, data) {
        state.listAgriculture.push(data);
        state.editOrAdd = false;
        state.itemSelected = {id: '', name: '', criteriaTypeList: []};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_AGRICULTURE_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {id: '', name: '', criteriaTypeList: []};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_AGRICULTURE_ITEM](state, data) {
        state.listAgriculture = state.listAgriculture.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.listAgriculture.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.listAgriculture[itemIndex], ...oldState};
            state.listAgriculture.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {id: '', name: '', criteriaTypeList: []};
    }
}
