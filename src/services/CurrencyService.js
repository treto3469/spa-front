import AbstractCrudService from '@/services/AbstractCrudService';

class CurrencyService extends AbstractCrudService {

    constructor() {
        super('/api/configuration/currency');
    }
}

export default new CurrencyService()
