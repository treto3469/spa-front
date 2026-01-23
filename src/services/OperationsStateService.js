import AbstractCrudService from '@/services/AbstractCrudService';

class OperationsStateService extends AbstractCrudService {

    constructor() {
        super('/api/project/operation_state');
    }

}

export default new OperationsStateService()
