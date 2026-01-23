import {default as client} from './HttpService';

class ReportDashBoardService {

    constructor() {
        this.path = '/api/dashboard';
    }

    getAllCycles() {
        return client.client.get(`${this.path}/get_all_cycles`)
    }

    taskStatusByCycles() {
        return client.client.get(`${this.path}/task_status_by_cycle`)
    }
}

export default new ReportDashBoardService()
