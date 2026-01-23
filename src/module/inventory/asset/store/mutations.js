import * as types from './mutations-type.js';

export default {
    [types.SET_ASSET_LIST](state, data) {
        state.assetList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.assetList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.fuelConsumptionList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_FUEL_SELECTED](state, data) {
        state.fuelConsumption = data.data;
    },
    [types.ADD_ASSET_LIST](state, data) {
        state.assetList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.fuelConsumptionList = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ASSET_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.fuelConsumptionList = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ASSET_ITEM](state, data) {
        state.assetList = state.assetList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.fuelConsumptionList
            .findIndex(o => o.id === data.id);
        const editedItem = {...state.itemSelected.fuelConsumptionList[itemIndex], ...data};
        state.itemSelected.fuelConsumptionList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.fuelConsumption.id;
        state.itemSelected.fuelConsumptionList.push(state.fuelConsumption);
    },
    [types.RESET_CRITERIA](state) {
        state.fuelConsumption = {count: '', registrationDate: '', measurementUnit: '', idT: Math.random()};
    },
    [types.DELETE_CRITERIA](state, data) {
        state.itemSelected.fuelConsumptionList =
            state.itemSelected.fuelConsumptionList
                .filter(o => o.id !== data.id);
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.assetList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.assetList[itemIndex], ...oldState};
            state.assetList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.fuelConsumptionList = [];
    }
}
