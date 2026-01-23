import * as types from './mutations-type.js';

export default {
    [types.SET_DISEASEVARIANTS_LIST](state, data) {
        state.diseaseDamageVariantsList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.diseaseDamageVariantsList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_DISEASEVARIANTS_LIST](state, data) {
        data.plagueDamageVariantsList = state.itemSelected.plagueDamageVariantsList;
        state.diseaseDamageVariantsList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
        this.dispatch('general/hideLoading');
    },
    [types.ADD_DISEASEVARIANTS_PLAGUE_LIST](state, data) {
        state.itemSelected.plagueDamageVariantsList = data.plagueDamageVariantsList;
        this.dispatch('general/hideLoading');
    },
    [types.REMOVE_DISEASEVARIANTS_PLAGUE_LIST](state, data) {
        state.itemSelected.plagueDamageVariantsList = data.plagueDamageVariantsList;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_DISEASEVARIANTS_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.diseaseDamageVariantsList.findIndex(o => o.id === data.id);
        const editedItem = {...state.diseaseDamageVariantsList[itemIndex], ...data};
        state.diseaseDamageVariantsList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_DISEASEVARIANTS_ITEM](state, data) {
        state.diseaseDamageVariantsList = state.diseaseDamageVariantsList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_DISEASEVARIANTS_IMAGEN_ITEM](state, data) {
        state.itemSelected.images = state.itemSelected.images.filter((f) => f.id !== data.id);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    variantListDialog(state) {
        state.variantList = !state.variantList;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.diseaseDamageVariantsList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.diseaseDamageVariantsList[itemIndex], ...oldState};
            state.diseaseDamageVariantsList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
    }
}
