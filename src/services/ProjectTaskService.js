import AbstractCrudService from '@/services/AbstractCrudService';

class ProjectTaskService extends AbstractCrudService {

    constructor() {
        super('/api/project/task');
    }

}

export default new ProjectTaskService()
