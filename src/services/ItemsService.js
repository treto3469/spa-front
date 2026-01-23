import {default as client} from './HttpService';
import AbstractCrudService from '@/services/AbstractCrudService';

class ItemsService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/item');
    }

    inventoryList() {
        return client.client.get(`${this.base_path}/inventory_list`)
    }
}

export default new ItemsService()
