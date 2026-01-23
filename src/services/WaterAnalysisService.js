import AbstractCrudService from '@/services/AbstractCrudService';

class WaterAnalysisService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/analysis/water_analysis', 'file', 'attachment');
    }

}

export default new WaterAnalysisService()
