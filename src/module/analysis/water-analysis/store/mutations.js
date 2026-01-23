import * as types from './mutations-type.js';

export default {
    [types.SET_WATER_LIST](state, data) {
        state.waterList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_AGRICULTURE_CRITERIA_SELECTED](state, data) {
        state.agricultureCriteria = data.data;
    },
    [types.RESET](state) {
        state.waterList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = state.defaultItem;
        state.itemSelected.waterAnalysisCriteriaList = [];
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.waterAnalysisCriteriaList
            .findIndex(o => o.agricultureAnalysisCriteria.id === data.agricultureAnalysisCriteria.id);
        const editedItem = {...state.itemSelected.waterAnalysisCriteriaList[itemIndex], ...data};
        state.itemSelected.waterAnalysisCriteriaList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.agricultureCriteria.id;
        state.itemSelected.waterAnalysisCriteriaList.push(state.agricultureCriteria);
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
        state.itemSelected.waterAnalysisCriteriaList =
            state.itemSelected.waterAnalysisCriteriaList
                .filter(o => o.agricultureAnalysisCriteria.id !== data.agricultureAnalysisCriteria.id);
    },
    [types.ADD_WATER_LIST](state, data) {
        state.waterList.push(data);
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.waterAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_WATER_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.waterAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_FILE_WATER_ITEM](state) {
        state.itemSelected.attachment = null;
        state.itemSelected.attachmentType = null;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_WATER_ITEM](state, data) {
        state.waterList = state.waterList.filter(o => o.id !== data);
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
            const itemIndex = state.waterList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.waterList[itemIndex], ...oldState};
            state.waterList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = state.defaultItem;
        state.itemSelected.waterAnalysisCriteriaList = [];
    }
}
