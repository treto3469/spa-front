import Vue from 'vue';
import * as types from './mutations-type';
import VueCurrencyInput from 'vue-currency-input';

export default {
    [types.UPDATE_LOADING](state, value) {
        state.loading = value
    },
    [types.SET_LAYOUT](state, newLayout = 'Default') {
        state.layout = newLayout
    },
    [types.SET_GLOBAL_CONFIG](state, data) {
        state.globalConfig = data;
        state.money = {
            currency: data.defaultCurrency.name,
            locale: data.language.startsWith('pt') ? 'pt-Pt' : data.language
        };
        Vue.use(VueCurrencyInput, {globalOptions: state.money});
    },
    [types.SET_SNACKBAR_NOTIFY](state, data) {
        state.snackBar = {...data, model: true};
    },
    [types.SHOW_CHANGE_PASSWORD](state, data) {
        state.showChangePassword = data;
    },
    [types.CHANGE_SIDE_MENU](state, data) {
        state.expand = data;
    }
}
