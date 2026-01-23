import AbstractCrudService from '@/services/AbstractCrudService';

class PlantAnalysisService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/analysis/plant_analysis', 'file', 'attachment');
    }

}

export default new PlantAnalysisService()
