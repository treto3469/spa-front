import {default as client} from './HttpService';

class BiService {

    constructor() {
        this.path = '/api/report';
    }

    getToken() {
        return client.client.get(this.path)
    }
}

export default new BiService()
