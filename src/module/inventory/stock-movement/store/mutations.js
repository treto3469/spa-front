import * as types from './mutations-type.js';

export default {
    [types.SET_STOCKMOVEMENT_LIST](state, data) {
        state.stockMovementList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.stockMovementList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.stockMovementDetailList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_STOCKMOVEMENT_LIST](state, data) {
        state.stockMovementList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.stockMovementDetailList = [];
        this.dispatch('items/fetchInventoryList');
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_STOCKMOVEMENT_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.stockMovementDetailList = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_STOCKMOVEMENT_ITEM](state, data) {
        state.stockMovementList = state.stockMovementList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.SET_DETAILITEM_SELECTED](state, data) {
        state.detailMovement = data.data;
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.stockMovementDetailList
            .findIndex(o => o.id === data.id);
        const editedItem = {...state.itemSelected.stockMovementDetailList[itemIndex], ...data};
        state.itemSelected.stockMovementDetailList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.detailMovement.id;
        state.detailMovement.idT = Math.random();
        state.itemSelected.stockMovementDetailList.push(state.detailMovement);
    },
    [types.RESET_CRITERIA](state) {
        state.detailMovement = {
            id: '', count: '', valuationRate: '', itemSerialList: [],
            item: null, stockMeasurementUnit: null, sourceWarehouse: null, targetWarehouse: null
        };
    },
    [types.DELETE_CRITERIA](state, data) {
        state.itemSelected.stockMovementDetailList = data.id ?
            state.itemSelected.stockMovementDetailList.filter(o => o.id !== data.id) :
            state.itemSelected.stockMovementDetailList.filter(o => o.idT !== data.idT)
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.stockMovementList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.stockMovementList[itemIndex], ...oldState};
            state.stockMovementList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.stockMovementDetailList = [];
    }
}
