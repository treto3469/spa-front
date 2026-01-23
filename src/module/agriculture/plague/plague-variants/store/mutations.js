import * as types from './mutations-type.js';

export default {
    [types.SET_PLAGUEVARIANTS_LIST](state, data) {
        state.plagueDamageVariantsList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.plagueDamageVariantsList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PLAGUEVARIANTS_LIST](state, data) {
        data.diseaseExposureVariantsList = state.itemSelected.diseaseExposureVariantsList;
        state.plagueDamageVariantsList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
        this.dispatch('general/hideLoading');
    },
    [types.ADD_PLAGUEVARIANTS_DISEASE_LIST](state, data) {
        state.itemSelected.diseaseExposureVariantsList = data.diseaseExposureVariantsList;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUEVARIANTS_DISEASE_ITEM](state, data) {
        state.itemSelected.diseaseExposureVariantsList = data.diseaseExposureVariantsList;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PLAGUEVARIANTS_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.plagueDamageVariantsList.findIndex(o => o.id === data.id);
        const editedItem = {...state.plagueDamageVariantsList[itemIndex], ...data};
        state.plagueDamageVariantsList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUEVARIANTS_ITEM](state, data) {
        state.plagueDamageVariantsList = state.plagueDamageVariantsList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLAGUEVARIANTS_IMAGEN_ITEM](state, data) {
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
            const itemIndex = state.plagueDamageVariantsList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.plagueDamageVariantsList[itemIndex], ...oldState};
            state.plagueDamageVariantsList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.diseaseExposureVariantsList = [];
        state.itemSelected.file = null;
    }
}
