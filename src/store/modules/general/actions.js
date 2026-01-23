import * as types from './mutations-type'
import UserService from '@/services/UserService';
import GettingStartedService from '@/services/GettingStartedService';

export default {
    showLoading({commit}) {
        commit(types.UPDATE_LOADING, true);
    },
    hideLoading({commit}) {
        commit(types.UPDATE_LOADING, false);
    },
    setLayout({commit}, layout) {
        commit(types.SET_LAYOUT, layout);
    },
    changePassword({commit}, data) {
        commit(types.SHOW_CHANGE_PASSWORD, data);
    },
    async passwordChange({commit}, form) {
        this.dispatch('general/showLoading');
        UserService.updatePassword(form)
            .then(({data}) => {
                localStorage.setItem('token', data.token);
                localStorage.setItem('refreshToken', data.refreshToken);
                this.dispatch('general/hideLoading')
            })
            .catch(() => this.dispatch('general/hideLoading'));
    },
    async setGlobalConfig({commit}) {
        const {data} = await GettingStartedService.globalConfigSystem();
        commit(types.SET_GLOBAL_CONFIG, data);
    },
    async changeGlobalConfig({commit}, mod) {
        const {data} = await GettingStartedService.setGlobalConfig(mod);
        commit(types.SET_GLOBAL_CONFIG, data);
        this.dispatch('general/hideLoading');
    },
    showNotify({commit}, {text, type = 'success'}) {
        commit(types.SET_SNACKBAR_NOTIFY, {text, type});
    }
}
