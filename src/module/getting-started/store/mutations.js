import * as types from './mutations-type.js';

export default {
    [types.SET_GLOBAL_CONFIG](state, data) {
        state.globalConfig = data;
        if (data.step !== -1) {
            localStorage.clear();
            if (data.step > 1) {
                state.stepper = data.step;
                state.locale = data.language;
                state.sgpaConnected = data.sgpaConnected;
            } else {
                state.stepper = 1;
            }
        } else if (data.step === -1) {
            window.location.href = '/login';
        }
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_STEP1](state) {
        state.stepper = 2;
        state.dialog = false;
    },
    [types.ADD_STEP2](state) {
        state.stepper = 3;
        state.dialog = false;
    },
    [types.CHECK_LOGIN](state, data) {
        state.userData = data;
    },
    [types.UNITS_USER](state, data) {
        state.units = data;
    }
}
