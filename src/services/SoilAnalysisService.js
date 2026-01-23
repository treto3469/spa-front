import AbstractCrudService from '@/services/AbstractCrudService';

class SoilAnalysisService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/analysis/soil_analysis', 'file', 'attachment');
    }

}

export default new SoilAnalysisService()
