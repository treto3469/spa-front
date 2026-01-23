import * as types from './mutations-type.js';

export default {
    [types.SET_WAREHOUSE_LIST](state, data) {
        state.listWarehouse = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.listWarehouse = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_WAREHOUSE_LIST](state, data) {
        state.listWarehouse.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_WAREHOUSE_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_WAREHOUSE_ITEM](state, data) {
        const list = [];
        for (let el of state.listWarehouse) {
            if (el.id !== data) {
                if (el.parent) {
                    if (el.parent.id != data) {
                        list.push(el);
                    }
                } else {
                    list.push(el);
                }
            }
        }
        state.listWarehouse = list;
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.listWarehouse.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.listWarehouse[itemIndex], ...oldState};
            state.listWarehouse.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
