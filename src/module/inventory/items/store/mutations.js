import * as types from './mutations-type.js';

export default {
    [types.SET_ITEMS_LIST](state, data) {
        state.itemsList = data
    },
    [types.SET_INVENTORY_LIST](state, data) {
        state.inventoryList = data
    },
    [types.SET_COUNTRY_LIST](state, data) {
        state.countryList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
        if (!state.itemSelected.isEquipment) {
            state.itemSelected.equipment = {
                brand: '',
                count: 0,
                useFuel: false,
                equipmentType: {},
                equipmentModel: {},
                equipmentGroup: {},
                measurementUnit: {}
            };
        }
    },
    [types.RESET](state) {
        state.itemsList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.equipment = {
            brand: '',
            count: 0,
            useFuel: false,
            equipmentType: {},
            equipmentModel: {},
            equipmentGroup: {},
            measurementUnit: {}
        };
    },
    [types.ADD_ITEMS_LIST](state, data) {
        state.itemsList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.equipment = {
            brand: '',
            count: 0,
            useFuel: false,
            equipmentType: {},
            equipmentModel: {},
            equipmentGroup: {},
            measurementUnit: {}
        };
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ITEMS_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.equipment = {
            brand: '',
            count: 0,
            useFuel: false,
            equipmentType: {},
            equipmentModel: {},
            equipmentGroup: {},
            measurementUnit: {}
        };
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ITEMS_ITEM](state, data) {
        state.itemsList = state.itemsList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        state.addButton = true;
        if (oldState.id) {
            const itemIndex = state.itemsList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.itemsList[itemIndex], ...oldState};
            state.itemsList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.equipment = {
            brand: '',
            count: 0,
            useFuel: false,
            equipmentType: {},
            equipmentModel: {},
            equipmentGroup: {},
            measurementUnit: {}
        };
    }
}
