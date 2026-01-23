import AbstractCrudService from '@/services/AbstractCrudService';

class AddressService extends AbstractCrudService {

    constructor() {
        super('/api/configuration/address');
    }
}

export default new AddressService()
