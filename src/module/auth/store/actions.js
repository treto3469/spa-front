import AuthService from '@/services/AuthService';
import UserService from '@/services/UserService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {

    login({dispatch, state}) {
        state.load = true;
        AuthService.login(state.credentials)
            .then((resp) => {
                localStorage.setItem('token', resp.data.token);
                localStorage.setItem('refreshToken', resp.data.refreshToken);
                dispatch('getProfile', resp.data);
            })
            .catch(() => {
                state.load = false;
                this.dispatch('general/showNotify', {text: i18n.t('auth.notification.loginError'), type: 'error'});
            });
    },
    logout({commit}) {
        commit(types.LOGOUT);
        this.dispatch('general/showNotify', {text: i18n.t('auth.notification.logout')});
    },
    getProfile({commit, state}, dataLogin) {
        UserService.getProfile()
            .then(({data}) => {
                commit(types.PROFILE, data);
                state.load = false;
                commit(types.LOGIN, dataLogin);
                this.dispatch('general/showNotify', {text: i18n.t('auth.notification.login')});
            }).catch((e) => {
            console.log(e)
        });
    },
    async refreshProfile({commit}) {
        UserService.getProfile()
            .then(({data}) => {
              //  localStorage.setItem('farmList', JSON.stringify(this.getters['farms/farmList']));
                commit(types.PROFILE, data);
            }).catch((e) => {
            console.log(e)
        });
    },
    async refresh({commit,state}) {
        const {data} = await AuthService.refreshToken({oldToken: state.token, refreshToken: state.refreshToken});
        commit(types.REFRESH, data);
    }
}
