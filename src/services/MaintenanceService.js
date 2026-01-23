import AbstractCrudService from '@/services/AbstractCrudService';

class MaintenanceService extends AbstractCrudService {

    constructor() {
        super('/api/assets/maintenance');
    }
}

export default new MaintenanceService()
