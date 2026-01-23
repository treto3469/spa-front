import AbstractCrudService from '@/services/AbstractCrudService';

class ItemGroupService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/item_group');
    }

}

export default new ItemGroupService()
