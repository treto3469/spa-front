import * as types from './mutations-type.js';

export default {
    [types.SET_EQUIPMENT_LIST](state, [data, tab]) {
        tab === 1 ?
            state.equipmentModelList = data :
            tab === 2 ?
                state.equipmentTypeList = data :
                state.equipmentGroupList = data;
        data.map((g) => g.tab = tab);
        state.equipmentList = [].concat(state.equipmentModelList, state.equipmentTypeList, state.equipmentGroupList);
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.equipmentList = [];
        state.equipmentModelList = [];
        state.equipmentTypeList = [];
        state.equipmentGroupList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_EQUIPMENT_LIST](state, [data, tab]) {
        tab === 1 ?
            state.equipmentModelList.push(data) :
            tab === 2 ?
                state.equipmentTypeList.push(data) :
                state.equipmentGroupList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.equipmentList = [].concat(state.equipmentModelList, state.equipmentTypeList, state.equipmentGroupList);
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_EQUIPMENT_ITEM](state, [data, tab]) {
        state.editOrAdd = false;
        if (tab === 1) {
            const itemIndex = state.equipmentModelList.findIndex(o => o.id === data.id);
            const editedItem = {...state.equipmentModelList[itemIndex], ...data};
            state.equipmentModelList.splice(itemIndex, 1, editedItem);
        } else if (tab === 2) {
            const itemIndex = state.equipmentTypeList.findIndex(o => o.id === data.id);
            const editedItem = {...state.equipmentTypeList[itemIndex], ...data};
            state.equipmentTypeList.splice(itemIndex, 1, editedItem);
        } else if (tab === 3) {
            const itemIndex = state.equipmentGroupList.findIndex(o => o.id === data.id);
            const editedItem = {...state.equipmentGroupList[itemIndex], ...data};
            state.equipmentGroupList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.equipmentList = [].concat(state.equipmentModelList, state.equipmentTypeList, state.equipmentGroupList);
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_EQUIPMENT_ITEM](state, [data, tab]) {
        tab === 1 ?
            state.equipmentModelList = state.equipmentModelList.filter(o => o.id !== data) :
            tab === 2 ?
                state.equipmentTypeList = state.equipmentTypeList.filter(o => o.id !== data) :
                state.equipmentGroupList = state.equipmentGroupList.filter(o => o.id !== data);

        state.equipmentList = [].concat(state.equipmentModelList, state.equipmentTypeList, state.equipmentGroupList);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            if (oldState.tab === 1) {
                const itemIndex = state.equipmentModelList.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.equipmentModelList[itemIndex], ...oldState};
                state.equipmentModelList.splice(itemIndex, 1, editedItem);
            } else if (oldState.tab === 2) {
                const itemIndex = state.equipmentTypeList.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.equipmentTypeList[itemIndex], ...oldState};
                state.equipmentTypeList.splice(itemIndex, 1, editedItem);
            } else if (oldState.tab === 3) {
                const itemIndex = state.equipmentGroupList.findIndex(o => o.id === oldState.id);
                const editedItem = {...state.equipmentGroupList[itemIndex], ...oldState};
                state.equipmentGroupList.splice(itemIndex, 1, editedItem);
            }
            state.equipmentList = [].concat(state.equipmentModelList, state.equipmentTypeList, state.equipmentGroupList);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
