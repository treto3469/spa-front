import AbstractCrudService from '@/services/AbstractCrudService';

class EquipmentModelService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/equipment_model');
    }
}

export default new EquipmentModelService()
