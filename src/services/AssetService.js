import AbstractCrudService from '@/services/AbstractCrudService';

class AssetService extends AbstractCrudService {

    constructor() {
        super('/api/assets/asset');
    }
}

export default new AssetService()
