import * as types from './mutations-type.js';

export default {
    [types.SET_WEATHER_LIST](state, data) {
        state.weatherList = data
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.SET_AGRICULTURE_CRITERIA_SELECTED](state, data) {
        state.agricultureCriteria = data.data;
    },
    [types.RESET](state) {
        state.weatherList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = state.defaultItem;
    },
    [types.EDIT_CRITERIA](state, data) {
        const itemIndex = state.itemSelected.weatherParametersList
            .findIndex(o => o.agricultureAnalysisCriteria.id === data.agricultureAnalysisCriteria.id);
        const editedItem = {...state.itemSelected.weatherParametersList[itemIndex], ...data};
        state.itemSelected.weatherParametersList.splice(itemIndex, 1, editedItem);
    },
    [types.ADD_CRITERIA](state) {
        delete state.agricultureCriteria.id;
        state.itemSelected.weatherParametersList.push(state.agricultureCriteria);
        state.aviableCriteria = state.aviableCriteria
            .filter(o => o.id !== state.agricultureCriteria.agricultureAnalysisCriteria.id);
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
        state.itemSelected.weatherParametersList =
            state.itemSelected.weatherParametersList
                .filter(o => o.agricultureAnalysisCriteria.id !== data.agricultureAnalysisCriteria.id);
        state.aviableCriteria.push(data.agricultureAnalysisCriteria);
    },
    [types.ADD_WEATHER_LIST](state, data) {
        state.weatherList.push(data);
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
    },
    [types.EDIT_WEATHER_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = state.defaultItem;
    },
    [types.DELETE_WEATHER_ITEM](state, data) {
        state.weatherList = state.weatherList.filter(o => o.id !== data);
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        state.addButton = true;
        if (oldState.id) {
            const itemIndex = state.weatherList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.weatherList[itemIndex], ...oldState};
            state.weatherList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = state.defaultItem;
    }
}
