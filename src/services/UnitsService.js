import AbstractCrudService from '@/services/AbstractCrudService';

class UnitsServiceService extends AbstractCrudService {

    constructor() {
        super('/api/nomenclature/measurement_unit');
    }
}

export default new UnitsServiceService()
