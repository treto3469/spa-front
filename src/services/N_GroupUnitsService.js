import {default as client} from './HttpService'

class N_GroupUnitsService {
    constructor() {
    }

    units() {
        return client.client.get('/api/nomenclature/measurement_unit_group');
    }

    save(unit, edit) {
        if (edit) {
            return client.client.put('/api/nomenclature/measurement_unit_group', unit);
        } else {
            return client.client.post('/api/nomenclature/measurement_unit_group', unit);
        }
    }

    delete(id) {
        return client.client.delete('/api/nomenclature/measurement_unit_group/' + id);
    }
}

export default new N_GroupUnitsService()
