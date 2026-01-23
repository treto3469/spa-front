import {default as client} from './HttpService';
import axios from 'axios';

class GettingStartedService {

    constructor() {
        this.path = '/api/configuration';
    }

    globalConfig() {
        return client.client.get(`${this.path}/setup_global_config`)
    }

    globalConfigSystem() {
        return client.client.get(`${this.path}/global_config`)
    }

    setGlobalConfigSystem(data) {
        return client.client.put(`${this.path}/global_config`, data)
    }

    step1(data) {
        return client.client.post(`${this.path}/configuration_step_1`, data)
    }

    step2(data) {
        return client.client.post(`${this.path}/configuration_step_2`, data)
    }

    step3(data) {
        return client.client.post(`${this.path}/configuration_step_3`, data)
    }

    step4(data) {
        return client.client.post(`${this.path}/configuration_step_4`, data)
    }

    unitsUser(token) {
        localStorage.setItem('token', token);
        return client.client.get('/api/integration/configuration/units')
    }

    /**
     * @deprecated [#1] since version 0.1 [#2].
     * [#3] Will be deleted in version 0.2.

     * [#4] In case you need similar behavior, implement it on you own,
     * preferably in vanilla JavaScript
     *
     * @param {array} objects - array buffer
     */
    mapDecoder(mapsSelected) {
        const list = mapsSelected
            .map((o) => client.maps.get(`/talhao/talhao-${o.unitCode}.pbf`, {responseType: 'arraybuffer'}));
        return axios.all(list);
    }
}

export default new GettingStartedService()
