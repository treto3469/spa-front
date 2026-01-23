import AbstractCrudService from '@/services/AbstractCrudService';

class ItemPriceService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/item_price');
    }

}

export default new ItemPriceService()
