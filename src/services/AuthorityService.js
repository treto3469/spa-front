import AbstractCrudService from '@/services/AbstractCrudService';

class AuthorityService extends AbstractCrudService {

    constructor() {
        super('/api/security/authority');
    }
}

export default new AuthorityService()
