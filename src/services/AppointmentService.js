import AbstractCrudService from '@/services/AbstractCrudService';

class AppointmentService extends AbstractCrudService {

    constructor() {
        super('/api/project/task/appointment');
    }
}

export default new AppointmentService()
