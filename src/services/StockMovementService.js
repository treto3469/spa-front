import AbstractCrudService from '@/services/AbstractCrudService';

class StockMovement extends AbstractCrudService {

    constructor() {
        super('/api/inventory/stock_movement');
    }
}

export default new StockMovement()
