import * as types from './mutations-type.js';

export default {
    [types.SET_SOIL_LIST](state, data) {
        state.textureList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_AGRICULTURE_CRITERIA_SELECTED](state, data) {
        state.agricultureCriteria = data.data;
    },
    [types.RESET](state) {
        state.textureList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = state.defaultItem;
        state.itemSelected.agricultureAnalysisCriteria = [];
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.soilTextureCriteriaList
            .findIndex(o => o.agricultureAnalysisCriteria.id === data.agricultureAnalysisCriteria.id);
        const editedItem = {...state.itemSelected.soilTextureCriteriaList[itemIndex], ...data};
        state.itemSelected.soilTextureCriteriaList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.agricultureCriteria.id;
        state.itemSelected.soilTextureCriteriaList.push(state.agricultureCriteria);
    },
    [types.RESET_CRITERIA](state) {
        state.agricultureCriteria = {
            id: '',
            value: '',
            minimumPermissibleValue: '',
            maximumPermissibleValue: '',
            agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
        }
    },
    [types.DELETE_CRITERIA](state, data) {
        state.itemSelected.soilTextureCriteriaList =
            state.itemSelected.soilTextureCriteriaList
                .filter(o => o.agricultureAnalysisCriteria.id !== data.agricultureAnalysisCriteria.id);
    },
    [types.ADD_SOIL_LIST](state, data) {
        state.textureList.push(data);
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.agricultureAnalysisCriteria = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_SOIL_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.agricultureAnalysisCriteria = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_FILE_SOIL_ITEM](state) {
        state.itemSelected.attachment = null;
        state.itemSelected.attachmentType = null;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_SOIL_ITEM](state, data) {
        state.textureList = state.textureList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
        state.showTable = true;
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.showTable = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        state.addButton = true;
        state.showTable = false;
        if (oldState.id) {
            const itemIndex = state.textureList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.textureList[itemIndex], ...oldState};
            state.textureList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = state.defaultItem;
        state.itemSelected.agricultureAnalysisCriteria = [];
    }
}
