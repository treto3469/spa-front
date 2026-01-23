import AbstractCrudService from '@/services/AbstractCrudService';

class EquipmentGroupService extends AbstractCrudService {

    constructor() {
        super('/api/inventory/equipment_group');
    }
}

export default new EquipmentGroupService()
