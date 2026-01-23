import * as types from './mutations-type.js';

export default {
    [types.SET_DISEASE_LIST](state, data) {
        state.diseaseList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.diseaseList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_DISEASE_LIST](state, data) {
        state.diseaseList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_DISEASE_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.diseaseList.findIndex(o => o.id === data.id);
        const editedItem = {...state.diseaseList[itemIndex], ...data};
        state.diseaseList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');

    },
    [types.DELETE_DISEASE_ITEM](state, data) {
        state.diseaseList = state.diseaseList.filter(o => o.id !== data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_DISEASE_IMAGE_ITEM](state) {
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
            const itemIndex = state.diseaseList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.diseaseList[itemIndex], ...oldState};
            state.diseaseList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
