import {default as client} from './HttpService';
import axios from 'axios';

class NotifyService {

    constructor() {
        this.path = '/api/notification';
    }

    edit(listNotify) {
        const list = listNotify
            .map((o) => client.client.put(`${this.path}/${o.idNotify}`));
        axios.all(list);
    }

    delete(id) {
        return client.client.delete(`${this.path}/${id}`)
    }

    deleteAll(listNotify) {
        const list = listNotify
            .map((o) => client.client.delete(`${this.path}/${o.idNotify}`));
        axios.all(list);
    }
}

export default new NotifyService()
