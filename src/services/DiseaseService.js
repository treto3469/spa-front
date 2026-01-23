import AbstractCrudService from '@/services/AbstractCrudService';

class DiseaseService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/disease');
    }
}

export default new DiseaseService()
