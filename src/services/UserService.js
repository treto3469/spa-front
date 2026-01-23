import {default as client} from './HttpService';
import AbstractCrudService from '@/services/AbstractCrudService';

class UserService extends AbstractCrudService {

    constructor() {
        super('/api/security/user');
    }

    updatePassword(data) {
        return client.client.post(`${this.base_path}/update_password`, data)
    }

    getProfile() {
        return client.client.get('/api/profile')
    }

    changeLanguage(language) {
        return client.client.put('/api/profile/language', {language: language})
    }

    changeDefaultFarm(farm) {
        return client.client.put('/api/profile/default_farm', {farmId: farm.id})
    }
}

export default new UserService()
