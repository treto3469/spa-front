import {default as client} from './HttpService'
import AbstractCrudService from '@/services/AbstractCrudService';

class DiseaseDamageVariantsService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/disease_exposure_variants');
    }

    deleteImage(idVariant, idImage) {
        return client.client.delete(`${this.base_path}/upload/image/${idVariant}?image_id=${idImage}`)
    }

    createPlague(data) {
        return client.client.post(`${this.base_path}/add_plague_damage_variants`, data)
    }

    deletePlague(data) {
        return client.client.delete(`${this.base_path}/delete_plague_damage_variants`, {data})
    }
}

export default new DiseaseDamageVariantsService()
