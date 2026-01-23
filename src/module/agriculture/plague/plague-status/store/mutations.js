import * as types from './mutations-type.js';

export default {
    [types.SET_PLAGUESTATUS_LIST](state, data) {
        state.plagueStatusList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.plagueStatusList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PLAGUESTATUS_LIST](state, data) {
        state.plagueStatusList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PLAGUESTATUS_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.plagueStatusList.findIndex(o => o.id === data.id);
        const editedItem = {...state.plagueStatusList[itemIndex], ...data};
        state.plagueStatusList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUESTATUS_ITEM](state, data) {
        state.plagueStatusList = state.plagueStatusList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUESTATUS_IMAGEN_ITEM](state, data) {
        state.itemSelected.image = null;
        state.itemSelected.imageType = null;
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    statusListDialog(state) {
        state.statusList = !state.statusList;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.plagueStatusList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.plagueStatusList[itemIndex], ...oldState};
            state.plagueStatusList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
