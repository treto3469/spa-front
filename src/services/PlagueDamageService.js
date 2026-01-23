import AbstractCrudService from '@/services/AbstractCrudService';

class PlagueDamageService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/plague_damage');
    }

}

export default new PlagueDamageService()
