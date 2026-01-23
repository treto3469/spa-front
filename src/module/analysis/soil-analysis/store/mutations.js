import * as types from './mutations-type.js';

export default {
    [types.SET_SOIL_LIST](state, data) {
        state.soilList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_AGRICULTURE_CRITERIA_SELECTED](state, data) {
        state.agricultureCriteria = data.data;
    },
    [types.RESET](state) {
        state.soilList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = state.defaultItem;
        state.itemSelected.soilAnalysisCriteriaList = [];
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.soilAnalysisCriteriaList
            .findIndex(o => o.agricultureAnalysisCriteria.id === data.agricultureAnalysisCriteria.id);
        const editedItem = {...state.itemSelected.soilAnalysisCriteriaList[itemIndex], ...data};
        state.itemSelected.soilAnalysisCriteriaList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.agricultureCriteria.id;
        state.itemSelected.soilAnalysisCriteriaList.push(state.agricultureCriteria);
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
        state.itemSelected.soilAnalysisCriteriaList =
            state.itemSelected.soilAnalysisCriteriaList
                .filter(o => o.agricultureAnalysisCriteria.id !== data.agricultureAnalysisCriteria.id);
    },
    [types.ADD_SOIL_LIST](state, data) {
        state.soilList.push(data);
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.soilAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_SOIL_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.soilAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_SOIL_ITEM](state, data) {
        state.soilList = state.soilList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_FILE_SOIL_ITEM](state) {
        state.itemSelected.attachment = null;
        state.itemSelected.attachmentType = null;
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
            const itemIndex = state.soilList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.soilList[itemIndex], ...oldState};
            state.soilList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = state.defaultItem;
        state.itemSelected.soilAnalysisCriteriaList = [];
    }
}
