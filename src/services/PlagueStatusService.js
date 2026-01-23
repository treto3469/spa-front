import AbstractCrudService from '@/services/AbstractCrudService';

class PlagueStatusService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/plague_status');
    }
}

export default new PlagueStatusService()
