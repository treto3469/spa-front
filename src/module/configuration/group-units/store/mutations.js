import * as types from './mutations-type'

export default {
    [types.SET_ALL_GROUPUNITS](state, data) {
        state.allGroupUnits = data
    }
}
