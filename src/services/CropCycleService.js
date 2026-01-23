import {default as client} from './HttpService';
import AbstractCrudService from '@/services/AbstractCrudService';

class CropCycleService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/crop_cycle');
    }

    listAllLight() {
        return client.client.get(`${this.base_path}/titles`)
    }

    addDiseaseVariant(data) {
        return client.client.post(`${this.base_path}/detected_disease`, data)
    }

    addPlagueVariant(data) {
        return client.client.post(`${this.base_path}/detected_plague`, data)
    }

    updateDiseaseVariant(data) {
        return client.client.put(`${this.base_path}/detected_disease`, data)
    }

    updatePlagueVariant(data) {
        return client.client.put(`${this.base_path}/detected_plague`, data)
    }

    deleteDiseaseVariant(data) {
        return client.client.delete(`${this.base_path}/detected_disease`, data)
    }

    deletePlagueVariant(data) {
        return client.client.delete(`${this.base_path}/detected_plague`, data)
    }

    updateRealData(data) {
        return client.client.post(`${this.base_path}/update_real_data`, data)
    }
}

export default new CropCycleService()
