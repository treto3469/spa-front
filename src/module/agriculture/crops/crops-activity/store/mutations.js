import * as types from './mutations-type'

export default {
    [types.SET_CROPS_ACTIVITY_LIST](state, data) {
        const resp = data.filter((d) => d.crop);
        state.cropsActivityList = [].concat(resp);
        state.cropsActivityListRaw = [].concat(resp);
    },
    [types.SET_CROPS_ACTIVITY_LIST_CROP](state, data) {
        state.cropsActivityList = state.cropsActivityListRaw.filter((c) => c.crop.id === data.id);
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.cropsActivityList = [];
        state.cropsActivityListRaw = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_CROPS_ACTIVITY_LIST](state, data) {
        state.cropsActivityList.push(data);
        state.cropsActivityListRaw.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_CROPS_ACTIVITY_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};

        const itemIndexRaw = state.cropsActivityListRaw.findIndex(o => o.id === data.id);
        const editedItemRaw = {...state.cropsActivityListRaw[itemIndexRaw], ...data};
        state.cropsActivityListRaw.splice(itemIndexRaw, 1, editedItemRaw);

        this.dispatch('general/hideLoading');
    },
    [types.DELETE_CROPS_ACTIVITY_ITEM](state, data) {
        state.cropsActivityList = state.cropsActivityList.filter(o => o.id !== data);
        state.cropsActivityListRaw = state.cropsActivityListRaw.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.cropsActivityList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.cropsActivityList[itemIndex], ...oldState};
            state.cropsActivityList.splice(itemIndex, 1, editedItem)

            const itemIndexRaw = state.cropsActivityListRaw.findIndex(o => o.id === oldState.id);
            const editedItemRaw = {...state.cropsActivityListRaw[itemIndexRaw], ...oldState};
            state.cropsActivityListRaw.splice(itemIndexRaw, 1, editedItemRaw);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
