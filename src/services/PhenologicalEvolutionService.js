import {default as client} from './HttpService';
import AbstractCrudService from '@/services/AbstractCrudService';

class PhenologicalEvolutionService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/phenological_evolution');
    }

    create(data) {
        return super.create(
            data.location.map((p) => ({
                state: data.state,
                location: p,
                cropCycle: data.cropCycle,
                changeDate: data.changeDate
            })));
    }

}

export default new PhenologicalEvolutionService()
