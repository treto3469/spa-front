import AbstractCrudService from '@/services/AbstractCrudService';

class PhenotypesService extends AbstractCrudService {

    constructor() {
        super('/api/nomenclature/phenological_state');
    }

}

export default new PhenotypesService()
