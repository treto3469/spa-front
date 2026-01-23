import * as types from './mutations-type'

export default {
    [types.SET_ALL_LOCATIONS_LIST](state, data) {
        state.locationsList = data
    },
    [types.SET_NEW_LOCATIONS_LIST](state, data) {
        state.locationsList = [...state.locationsList, ...data];
        state.dialogImportLocations = false;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.locationsList = [];
        state.editOrAdd = false;
        state.dialogImportLocations = false;
        state.addButton = true;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_ALL_LOCATIONS_LIST](state, data) {
        state.locationsList.push(data);
        state.editOrAdd = false;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ALL_LOCATIONS_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ALL_LOCATIONS_ITEM](state, data) {
        state.locationsList = state.locationsList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.LOCATIONS_DIALOG](state, farm) {
        state.locationDialog = !state.locationDialog;
        state.farms = farm;
        state.addButton = true;
    },
    [types.DELETE_LOCATIONS_LIST](state, farm) {
        state.locationsList = state.locationsList.filter((f) => f.farm.id === farm);
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    dialogImportLocations(state) {
        state.dialogImportLocations = !state.dialogImportLocations;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.locationsList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.locationsList[itemIndex], ...oldState};
            state.locationsList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = Object.assign({}, JSON.parse(JSON.stringify(state.defaultItem)));
    }
}
