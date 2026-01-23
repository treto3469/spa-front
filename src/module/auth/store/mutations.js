import router from '@/router';
import * as types from './mutations-type.js';
import {default as axios} from '@/services/HttpService';
import AuthService from '@/services/AuthService';
import i18n from '@/plugins/i18n';

export default {
    [types.LOGIN](state, data) {
        localStorage.setItem('token', data.token);
        state.token = data.token;
        const decode = AuthService.parseJwt(state.token);
        state.roles = decode.roles;
        state.exp = decode.exp;
        state.id = decode.id;
        state.username = decode.name;
        i18n.locale = data.language;
        localStorage.setItem('locale', data.language);
        localStorage.setItem('globalConfig', JSON.stringify(data.globalConfig));
        localStorage.setItem('farmList', JSON.stringify(data.farmList));
        this.commit('general/SET_GLOBAL_CONFIG', data.globalConfig);
        this.dispatch('general/setLayout', 'Default');
        router.push({name: 'dashboard'});
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.credentials = data.data;
    },
    [types.LOGOUT](state) {
        state.token = '';
        state.refreshToken = '';
        state.roles = [];
        state.exp = 0;
        state.id = '';
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        delete axios.client.defaults.headers.common['Authorization'];
        this.dispatch('general/setLayout', 'Login');
        router.push({name: 'login'});
    },
    [types.REFRESH](state, data) {
        const decode = AuthService.parseJwt(data.token);
        localStorage.setItem('token', data.token);
        localStorage.setItem('refreshToken', data.refreshToken);
        state.roles = decode.roles;
        state.token = data.token;
        state.exp = decode.exp;
        state.username = decode.name;
        state.refresh = false;
    },
    [types.LOAD_INIT_DATA](state) {
        if (state.token !== '') {
            const decode = AuthService.parseJwt(state.token);
            state.roles = decode.roles;
            state.exp = decode.exp;
            state.id = decode.id;
            state.username = decode.name;
            const time = AuthService.isTokenExpired(decode.exp);
            if (time < 0) {
                state.roles = [];
                state.token = '';
                state.exp = 0;
                state.id = '';
                localStorage.removeItem('token');
                delete axios.client.defaults.headers.common['Authorization'];
                this.dispatch('general/setLayout', 'Login');
                router.push({name: 'login'});
            } else if (time < 300) {
                this.dispatch('general/setLayout', 'Default');
                this.dispatch('login/refresh');
            }
        } else {
            this.dispatch('general/setLayout', 'Login');
            if (!router.history.pending)
                router.push({name: 'login'});
            else if (router.history.pending.name !== 'getting-started')
                router.push({name: 'login'});
        }
    },
    [types.PROFILE](state, data) {
        state.farmSelected = data.farmSelected;
        localStorage.setItem('farmSelected', JSON.stringify(data.farmSelected));
    }
}
