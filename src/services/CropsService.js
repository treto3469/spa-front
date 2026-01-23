import AbstractCrudService from '@/services/AbstractCrudService';

class CropsService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/crop');
    }
}

export default new CropsService()
