import * as types from './mutations-type.js';

export default {
    fetchListDiseaseCrop({commit}, data) {
        commit(types.SET_DISEASECROP_LIST, data)
    },
    createDiseaseCrop({commit}, data) {
        delete data.id;
        commit(types.ADD_DISEASECROP_LIST, data)
    },
    editDiseaseCrop({commit}, data) {
        commit(types.EDIT_DISEASECROP_ITEM, data)
    },
    deleteDiseaseCrop({commit}, data) {
        commit(types.DELETE_DISEASECROP_ITEM, data)
    },
    reset({commit}) {
        commit(types.RESET)
    }
}
