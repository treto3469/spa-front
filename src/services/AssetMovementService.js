import AbstractCrudService from '@/services/AbstractCrudService';

class AssetMovementService extends AbstractCrudService {

    constructor() {
        super('/api/assets/asset_movement');
    }
}

export default new AssetMovementService()
