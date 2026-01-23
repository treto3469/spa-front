import * as types from './mutations-type'

export default {
    [types.SET_FARM_LIST](state, data) {
        state.farmList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.farmList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_FARM_LIST](state, data) {
        state.farmList.push(data);
        state.editOrAdd = false;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
    },
    [types.EDIT_FARM_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_FARM_ITEM](state, data) {
        state.farmList = state.farmList.filter(o => o.id !== data);
        this.commit('locations/DELETE_LOCATIONS_LIST', data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.farmList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.farmList[itemIndex], ...oldState};
            state.farmList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
    }
}
