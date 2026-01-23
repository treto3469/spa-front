import * as types from './mutations-type.js';

export default {
    [types.SET_ASSET_MOVEMENT_LIST](state, data) {
        state.assetMovementList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.assetMovementList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.assetMovementDetailList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_ASSET_MOVEMENT_LIST](state, data) {
        state.assetMovementList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.assetMovementDetailList = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ASSET_MOVEMENT_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.assetMovementDetailList = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ASSET_MOVEMENT_ITEM](state, data) {
        state.assetMovementList = state.assetMovementList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.assetMovementList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.assetMovementList[itemIndex], ...oldState};
            state.assetMovementList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.assetMovementDetailList = [];
    }
}
