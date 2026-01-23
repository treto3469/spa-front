import AbstractCrudService from '@/services/AbstractCrudService';

class DiseaseCasualService extends AbstractCrudService {

    constructor() {
        super('/api/nomenclature/causal_agent');
    }
}

export default new DiseaseCasualService()
