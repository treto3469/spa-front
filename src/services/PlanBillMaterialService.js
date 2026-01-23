import AbstractCrudService from '@/services/AbstractCrudService';

class PlanBillMaterialService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/bill_of_material');
    }

}

export default new PlanBillMaterialService()
