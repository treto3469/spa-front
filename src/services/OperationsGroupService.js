import AbstractCrudService from '@/services/AbstractCrudService';

class OperationsGroupService extends AbstractCrudService {

    constructor() {
        super('/api/project/operation_group');
    }
}

export default new OperationsGroupService()
