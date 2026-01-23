import * as types from './mutations-type'

export default {
    [types.SET_CROPS_LIST](state, data) {
        state.cropsList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.cropsList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.varietyList = [];
        state.itemSelected.phenologicalStateList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_VARIANT_SELECTED](state, data) {
        state.variant = data.data;
    },
    [types.EDIT_VARIANT](state, data) {
        const itemIndex = data.id ?
            state.itemSelected.varietyList.findIndex(o => o.id === data.id) :
            state.itemSelected.varietyList.findIndex(o => o.idT === data.idT);
        const editedItem = {...state.itemSelected.varietyList[itemIndex], ...data};
        state.itemSelected.varietyList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_VARIANT](state) {
        delete state.variant.id;
        state.variant.idT = Math.random();
        state.itemSelected.varietyList.push(state.variant);
    },
    [types.RESET_VARIANT](state) {
        state.variant = {
            id: '', crop: null, resistant: false,
            name: '', color: '#ffffff',
            cropSpacing: 0, cropSpacingUm: null,
            rowSpacing: 0, rowSpacingUm: null,
            plantingArea: 0, plantingAreaUm: null,
            yield: 0, yieldUm: null,
        }
    },
    [types.DELETE_VARIANT](state, data) {
        state.itemSelected.varietyList = data.id ?
            state.itemSelected.varietyList.filter(o => o.id !== data.id) :
            state.itemSelected.varietyList.filter(o => o.idT !== data.idT);
    },
    [types.ADD_CROPS_LIST](state, data) {
        state.cropsList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.varietyList = [];
        state.itemSelected.phenologicalStateList = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_CROPS_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.varietyList = [];
        state.itemSelected.phenologicalStateList = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_CROPS_ITEM](state, data) {
        state.cropsList = state.cropsList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.cropsList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.cropsList[itemIndex], ...oldState};
            state.cropsList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.varietyList = [];
        state.itemSelected.phenologicalStateList = [];
    }
}
