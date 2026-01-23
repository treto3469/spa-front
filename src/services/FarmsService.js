import {default as client} from './HttpService'
import AbstractCrudService from '@/services/AbstractCrudService';

class FarmsService extends AbstractCrudService {
    constructor() {
        super('/api/agriculture/farm');
    }

    uploadFarm(data) {
        return client.client.post(`${this.base_path}/upload`, data)
    }

}

export default new FarmsService()
