import * as types from './mutations-type.js';

export default {
    [types.SET_PLAGUE_LIST](state, data) {
        state.plagueList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.plagueList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PLAGUE_LIST](state, data) {
        state.plagueList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PLAGUE_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.plagueList.findIndex(o => o.id === data.id);
        const editedItem = {...state.plagueList[itemIndex], ...data};
        state.plagueList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUE_ITEM](state, data) {
        state.plagueList = state.plagueList.filter(o => o.id !== data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUE_IMAGE_ITEM](state) {
        state.itemSelected.image = null;
        state.itemSelected.imageType = null;
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.plagueList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.plagueList[itemIndex], ...oldState};
            state.plagueList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
