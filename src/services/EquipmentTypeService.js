import AbstractCrudService from '@/services/AbstractCrudService';

class EquipmentTypeService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/equipment_type');
    }
}

export default new EquipmentTypeService()
