import AbstractCrudService from '@/services/AbstractCrudService';

class OperationsTypeService extends AbstractCrudService {

    constructor() {
        super('/api/project/operation_type');
    }
}

export default new OperationsTypeService()
