import * as types from './mutations-type.js';

export default {
    [types.SET_PLANT_LIST](state, data) {
        state.plantList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_AGRICULTURE_CRITERIA_SELECTED](state, data) {
        state.agricultureCriteria = data.data;
    },
    [types.RESET](state) {
        state.plantList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = state.defaultItem;
        state.itemSelected.plantAnalysisCriteriaList = [];
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.plantAnalysisCriteriaList
            .findIndex(o => o.agricultureAnalysisCriteria.id === data.agricultureAnalysisCriteria.id);
        const editedItem = {...state.itemSelected.plantAnalysisCriteriaList[itemIndex], ...data};
        state.itemSelected.plantAnalysisCriteriaList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.agricultureCriteria.id;
        state.itemSelected.plantAnalysisCriteriaList.push(state.agricultureCriteria);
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
        state.itemSelected.plantAnalysisCriteriaList =
            state.itemSelected.plantAnalysisCriteriaList
                .filter(o => o.agricultureAnalysisCriteria.id !== data.agricultureAnalysisCriteria.id);
    },
    [types.ADD_PLANT_LIST](state, data) {
        state.plantList.push(data);
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.plantAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PLANT_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
        state.itemSelected.plantAnalysisCriteriaList = [];
        state.showTable = false;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_FILE_PLANT_ITEM](state) {
        state.itemSelected.attachment = null;
        state.itemSelected.attachmentType = null;
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PLANT_ITEM](state, data) {
        state.plantList = state.plantList.filter(o => o.id !== data);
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
            const itemIndex = state.plantList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.plantList[itemIndex], ...oldState};
            state.plantList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = state.defaultItem;
        state.itemSelected.soilAnalysisCriteriaList = [];
    }
}
