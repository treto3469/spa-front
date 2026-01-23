import {client} from './HttpService'

const NoficationService = {
    base_path: 'notificacao',

    all() {
        return client.get(this.base_path)
    }
}
export default NoficationService
