import axios from 'axios';
import {default as client} from './HttpService';

class AuthService {
    constructor() {
        this.path = '/api/auth';
    }

    login(data) {
        return client.client.post(`${this.path}/login`, data)
    }

    logout() {
        return client.client.get(`${this.path}/logout`)
    }

    refreshToken(data) {
        return axios({url: `${process.env.VUE_APP_BACK_API}${this.path}/refresh_token`, method: 'PUT', data});
    }

    parseJwt(token) {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        return JSON.parse(jsonPayload);
    }

    isTokenExpired(exp) {
        const date = new Date(0);
        date.setUTCSeconds(exp);
        return (date.valueOf() - new Date().valueOf()) / 1000;
    }
}

export default new AuthService()
