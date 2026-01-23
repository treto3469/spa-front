import AbstractCrudService from '@/services/AbstractCrudService';

class RoleService extends AbstractCrudService {

    constructor() {
        super('/api/security/role');
    }

}

export default new RoleService()
