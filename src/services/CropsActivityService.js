import AbstractCrudService from '@/services/AbstractCrudService';

class CropsActivityService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/agriculture_task');
    }
}

export default new CropsActivityService()
