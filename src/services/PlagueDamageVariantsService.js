import {default as client} from './HttpService'
import AbstractCrudService from '@/services/AbstractCrudService';

class PlagueDamageVariantsService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/plague_damage_variants');
    }

    deleteImage(idVariant, idImage) {
        return client.client.delete(`${this.base_path}/upload/image/${idVariant}?image_id=${idImage}`)
    }

    createDisease(data) {
        return client.client.post(`${this.base_path}/add_disease_exposure_variants`, data)
    }

    deleteDisease(data) {
        return client.client.delete(`${this.base_path}/delete_disease_exposure_variants`, {data})
    }
}

export default new PlagueDamageVariantsService()
