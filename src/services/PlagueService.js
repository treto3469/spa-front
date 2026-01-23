import AbstractCrudService from '@/services/AbstractCrudService';

class PlagueService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/plague');
    }
}

export default new PlagueService()
