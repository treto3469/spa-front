import * as types from './mutations-type.js';

export default {
    [types.SET_PHENOLOGICAL_EVOLUTION_LIST](state, data) {
        state.phenologicalEvolutionList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.phenologicalEvolutionList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.location = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PHENOLOGICAL_EVOLUTION_LIST](state, data) {
        state.phenologicalEvolutionList = [].concat(state.phenologicalEvolutionList, data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.location = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PHENOLOGICAL_EVOLUTION_ITEM](state, data) {
        state.editOrAdd = false;
        const itemIndex = state.phenologicalEvolutionList.findIndex(o => o.id === data.id);
        const editedItem = {...state.phenologicalEvolutionList[itemIndex], ...data};
        state.phenologicalEvolutionList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.location = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PHENOLOGICAL_EVOLUTION_ITEM](state, data) {
        state.phenologicalEvolutionList = state.phenologicalEvolutionList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
        state.itemSelected.cropCycle = this.getters['projectsTask/cycleSelected'];
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.phenologicalEvolutionList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.phenologicalEvolutionList[itemIndex], ...oldState};
            state.phenologicalEvolutionList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
