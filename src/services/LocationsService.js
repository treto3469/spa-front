import {default as client} from './HttpService';
import AbstractCrudService from '@/services/AbstractCrudService';

class LocationsService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/location');
    }

    listAll() {
        return client.client.get(`${this.base_path}/all`)
    }

    list() {
        return client.client.get(this.base_path)
    }

}

export default new LocationsService()
