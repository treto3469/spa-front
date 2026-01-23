import axios, {Cancel, CancelToken} from 'axios';
import store from '@/store';
import {default as request} from '@/middlewares/check-rules';
import AuthService from '@/services/AuthService';

export const client = axios.create({
    baseURL: process.env.VUE_APP_BACK_API,
    timeout: 1000000
});

export const clientServer = axios.create({
    baseURL: process.env.VUE_APP_BACK_SERVER,
    timeout: 1000000
});

export const mapBoxAPI = axios.create({
    baseURL: process.env.VUE_APP_MAPBOX_API,
    timeout: 1000000
});

export const maps = axios.create({
    baseURL: process.env.VUE_APP_MAP_SERVER,
    timeout: 1000000
});

client.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    let flag = false;
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
        const time = AuthService.parseJwt(token);
        const timeLeft = AuthService.isTokenExpired(time.exp);
        if (timeLeft >= 0 && timeLeft < 120 && !store.getters['login/refresh']) {
            store.state.login.refresh = true;
            store.dispatch('login/refresh');
        } else if (timeLeft < 0) {
            flag = true;
        }
    }
    if (flag) {
        return {
            ...config,
            cancelToken: new CancelToken((cancel) => cancel('tokenExpire'))
        };
    } else if (request.request(config, token)) {
        return {
            ...config,
            cancelToken: new CancelToken((cancel) => cancel('cancelRequest'))
        };
    }
    return config;
}, error => Promise.reject(error));

client.interceptors.response.use(response => response, error => {
    if (error instanceof Cancel) {
        if (error.message === 'cancelRequest') {
            return Promise.reject(error);
        } else if (error.message === 'tokenExpire') {
            store.commit('login/LOGOUT');
            error.message = 'cancelRequest';
        }
    } else {
        if (error.message !== 'Network Error') {
            const {status} = error.response;
            if (status === 401 && store.getters['login/isLoggedIn']) {
                store.dispatch('login/logout');
            } else if (status === 403) {
                return Promise.reject(error);
            }
        } else {
            Promise.reject(error);
        }
    }
    return Promise.reject(error);
});

export default {client, clientServer, mapBoxAPI, maps}
