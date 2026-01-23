import store from '@/store';
import AuthService from '@/services/AuthService';

const rules = [
//!auth
    {match: '/api/configuration/configuration_step_1', method: 'post', auth: false, role: ['All']},
    {match: '/api/configuration/configuration_step_2', method: 'post', auth: false, role: ['All']},
    {match: '/api/configuration/setup_global_config', method: 'get', auth: false, role: ['All']},
    {match: '/api/configuration/currency', method: 'get', auth: false, role: ['All']},
    {match: '/api/auth/login', method: 'post', auth: false, role: ['All']},
    {match: '/api/report', method: 'get', auth: false, role: ['All']},
//auth
    {match: '/api/auth/logout', method: 'get', auth: true, role: ['All']},
    {match: '/api/auth/refresh_token', method: 'put', auth: true, role: ['All']},
    {match: '/api/user/update_password', method: 'put', auth: true, role: ['All']},
    {match: '/api/attachments', method: 'get', auth: true, role: ['All']},
    {match: '/api/profile/language', method: 'put', auth: true, role: ['All']},
    {match: '/api/profile/default_farm', method: 'put', auth: true, role: ['All']},
    {match: '/api/profile', method: 'get', auth: true, role: ['All']},
    {match: '/api/dashboard', method: 'get', auth: true, role: ['All']},
//controllers
    {
        match: '/api/nomenclature/',
        auth: true,
        access: [{
            role: ['Nomenclature_Read', 'Nomenclature_Write', 'Agriculture_Write', 'Asset_Write',
                'Inventory_Write', 'Location_Write', 'Project_Write', 'Analysis_Write']
        },
            {role: ['Nomenclature_Write']}]
    },
    {
        match: '/api/agriculture/analysis/',
        auth: true,
        access: [{role: ['Analysis_Read', 'Analysis_Write', 'Agriculture_Write']},
            {role: ['Analysis_Write']}]
    },
    {
        match: '/api/agriculture/location',
        auth: true,
        access: [{
            role: ['Location_Read', 'Location_Write', 'Agriculture_Write', 'Analysis_Write',
                'Asset_Write', 'Project_Write']
        },
            {role: ['Location_Write']}]
    },
    {
        match: '/api/agriculture/farm',
        auth: true,
        access: [{role: ['Location_Read', 'Location_Write', 'Configuration_Write']},
            {role: ['Location_Write']}]
    },
    {
        match: '/api/configuration/',
        auth: true,
        access: [{role: ['Configuration_Read', 'Configuration_Write', 'Inventory_Write', 'Project_Write']},
            {role: ['Configuration_Write']}]
    },
    {
        match: '/api/agriculture/',
        auth: true,
        access: [{role: ['Agriculture_Read', 'Agriculture_Write']},
            {role: ['Agriculture_Write']}]
    },
    {
        match: '/api/assets/',
        auth: true,
        access: [{role: ['Asset_Read', 'Asset_Write', 'Inventory_Write', 'Project_Write']},
            {role: ['Asset_Write']}]
    },
    {
        match: '/api/inventory/',
        auth: true,
        access: [{role: ['Inventory_Read', 'Inventory_Write', 'Asset_Write']},
            {role: ['Inventory_Write']}]
    },
    {
        match: '/api/project/',
        auth: true,
        access: [{role: ['Project_Read', 'Project_Write', 'Inventory_Write', 'Location_Write']},
            {role: ['Project_Write']}]
    },
    {
        match: '/api/security/',
        auth: true,
        access: [{role: ['Security_Read', 'Security_Write']},
            {role: ['Security_Write']}]
    },
    {match: '/api/monitoring/services_order', auth: true, access: [{role: ['All']}, {role: ['All']}]},
    {match: '/api/notification/', auth: true, access: [{role: ['All']}, {role: ['All']}]},
    {match: '/spa-websocket/', method: 'get', auth: true, role: ['All']},
    {match: '/api/integration/configuration/', method: 'get', auth: true, role: ['Configuration_Write']},
    {match: '/api/integration/inventory/', method: 'get', auth: true, role: ['Inventory_Write']},
    {match: '/api/integration/operation/', method: 'get', auth: true, role: ['Project_Write']},
    {match: '/api/integration/security/', method: 'get', auth: true, role: ['Security_Write']},
];

export const navigate = (to, from, next) => {
    if (store.getters['login/isLoggedIn']) {
        if (to.name === 'login' || to.name === 'getting-started') {
            next({name: 'dashboard'});
        } else {
            const roles = store.getters['login/roles'];
            const access = roles.filter(o => o.indexOf(to.meta.domain) !== -1);
            if (to.meta.domain === 'All') {
                next();
            } else if (access.length !== 0) {
                to.meta.hasWriter = !!access.find(f => f.indexOf('Write') !== -1);
                next();
            } else {
                next({name: 'dashboard'});
            }
        }
    } else if (to.name === 'login' || to.name === 'getting-started') {
        next();
    } else {
        localStorage.removeItem('token');
        next({name: 'login'});
    }
};

export const request = (config, token) => {
    const path = rules.find(f => config.url.match(f.match));
    if (path) {
        if (path.auth) {
            if (token) {
                const roles = AuthService.parseJwt(token).roles;
                if (path.hasOwnProperty('method')) {
                    if (path.method === config.method) {
                        if (path.role[0] === 'All') {
                            return false;
                        } else {
                            return !roles.find(o => path.role.filter(f => `ROLE_${f}` === o).length !== 0);
                        }
                    } else {
                        return true;
                    }
                } else {
                    roles.push('ROLE_All');
                    if (config.method === 'get') {
                        return !roles.find(o => path.access[0].role.filter(f => `ROLE_${f}` === o).length !== 0);
                    } else {
                        return !roles.find(o => path.access[1].role.filter(f => `ROLE_${f}` === o).length !== 0);
                    }
                }
            } else {
                return true;
            }
        } else {
            return false;
        }
    } else {
        return true;
    }
};

export default {navigate, request}
