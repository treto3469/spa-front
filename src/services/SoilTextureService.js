import AbstractCrudService from '@/services/AbstractCrudService';

class SoilTextureService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/analysis/soil_texture', 'file', 'attachment');
    }

}

export default new SoilTextureService()
