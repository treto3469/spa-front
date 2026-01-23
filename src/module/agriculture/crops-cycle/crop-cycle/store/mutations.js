import _ from 'lodash';
import * as types from './mutations-type'

export default {
    [types.SET_CYCLES_LIST](state, data) {
        state.cropCycleList = data;
    },
    [types.SET_CYCLES_LIST_LIGHT](state, data) {
        state.cropCycleLight = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.cropCycleList = [];
        state.cropCycleLight = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.cropCycleVarietyList = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_CYCLES_LIST](state, data) {
        state.cropCycleList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.cropCycleVarietyList = [];
        this.dispatch('projectsTask/fetchListProjectTasks');
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_CYCLES_ITEM](state) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.cropCycleVarietyList = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_CYCLES_ITEM](state, data) {
        state.cropCycleList = state.cropCycleList.filter(o => o.id !== data);
        this.commit('projectsTask/CHANGE_CROP_CYCLE', data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.cropCycleList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.cropCycleList[itemIndex], ...oldState};
            state.cropCycleList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.cropCycleVarietyList = [];
    },
    [types.SET_VARIANT_SELECTED](state, data) {
        state.variant = data.data;
    },
    [types.ADD_LOCATION_VARIETY](state, data) {
        const size = state.variant.selectLocation.length;

        state.variant.selectLocation.forEach((l) => {
            const rep = state.itemSelected.cropCycleVarietyList
                .find((f) => (f.variety === state.variant.selectVariety.id && f.location === l.id));
            if (!rep) {
                const plantCount = Math.round((10000 / (data.cropSpacing * data.rowSpacing)) * l.area)
                state.itemSelected.cropCycleVarietyList.push({
                    idT: Math.random(),
                    color: state.variant.selectVariety.color,
                    variety: {id: state.variant.selectVariety.id, name: state.variant.selectVariety.name},
                    location: l.id,
                    plantCount: size > 1 ? plantCount : data.plantCount,
                    area: size > 1 ? l.area : data.area,
                    plantingYear: state.variant.plantingYear,
                    areaMeasurementUnit: state.variant.selectVariety.plantingAreaUm,
                    cropSpacing: data.cropSpacing,
                    cropSpacingUm: state.variant.selectVariety.cropSpacingUm,
                    rowSpacing: data.rowSpacing,
                    rowSpacingUm: state.variant.selectVariety.rowSpacingUm,
                    plantingArea: state.variant.selectVariety.plantingArea,
                    plantingAreaUm: state.variant.selectVariety.plantingAreaUm,
                    yield: state.variant.selectVariety.yield,
                    yieldUm: state.variant.selectVariety.yieldUm,
                    rowNumber: size > 1 ? '' : state.variant.rowNumber,
                    resistant: state.variant.resistant,
                    graft: state.variant.graft,
                    failuresPercent: state.variant.failuresPercent,
                    clone: state.variant.clone,
                });
            }
        });
        state.variant = Object.assign({}, state.defaultVariant);
    },
    [types.EDIT_LOCATION_VARIETY](state, data) {
        const itemIndex = data.id ?
            state.itemSelected.cropCycleVarietyList.findIndex(o => o.id === data.id) :
            state.itemSelected.cropCycleVarietyList.findIndex(o => o.idT === data.idT);
        const editedItem = {...state.itemSelected.cropCycleVarietyList[itemIndex], ...data};
        state.itemSelected.cropCycleVarietyList.splice(itemIndex, 1, editedItem);
        state.variant = Object.assign({}, state.defaultVariant);
    },
    [types.DELETE_LOCATION_VARIETY](state, data) {
        state.itemSelected.cropCycleVarietyList = data.id ?
            state.itemSelected.cropCycleVarietyList.filter(o => o.id !== data.id) :
            state.itemSelected.cropCycleVarietyList.filter(o => o.idT !== data.idT);
    },
    [types.RESET_LOCATION_VARIETY](state, data) {
        if (!_.isEmpty(data)) {
            const itemIndex = data.id ?
                state.itemSelected.cropCycleVarietyList.findIndex(o => o.id === data.id) :
                state.itemSelected.cropCycleVarietyList.findIndex(o => o.idT === data.idT);
            const editedItem = {...state.itemSelected.cropCycleVarietyList[itemIndex], ...data};
            state.itemSelected.cropCycleVarietyList.splice(itemIndex, 1, editedItem);
        }
        state.variant = Object.assign({}, state.defaultVariant);
    },
}
