import AbstractCrudService from '@/services/AbstractCrudService';

class FieldTaskService extends AbstractCrudService {
    constructor() {
        super('/api/nomenclature/field_task');
    }

}

export default new FieldTaskService()
