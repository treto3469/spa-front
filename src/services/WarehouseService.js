import AbstractCrudService from '@/services/AbstractCrudService';

class WarehouseService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/warehouse');
    }
}

export default new WarehouseService()
