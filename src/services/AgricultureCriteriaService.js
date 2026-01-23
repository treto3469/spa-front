import AbstractCrudService from '@/services/AbstractCrudService';

class AgricultureCriteriaService extends AbstractCrudService {

    constructor() {
        super('/api/nomenclature/agriculture/analysis_criteria');
    }
}

export default new AgricultureCriteriaService()
