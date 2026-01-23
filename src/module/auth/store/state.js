import AuthService from '@/services/AuthService';

export default {
    roles: localStorage.getItem('token') ? AuthService.parseJwt(localStorage.getItem('token')).roles : [],
    exp: '',
    id: '',
    refresh: false,
    load: false,
    token: localStorage.getItem('token') || '',
    refreshToken: localStorage.getItem('refreshToken') || '',
    farmSelected: JSON.parse(localStorage.getItem('farmSelected')) || '',
    username: '',
    credentials: {
        username: '',
        password: ''
    }
}
