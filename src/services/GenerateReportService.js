import {default as client} from './HttpService';

class GenerateReportService {

    constructor() {
        this.path = '/api/report';
    }

    getPlannedActivities(params) {
        return client.client
            .get(`${this.path}/planned_activities?crop_cycle_id=${params.cycle}&general=${params.general}&format=${params.format}`,
                {responseType: 'arraybuffer'}
            );
    }

    getPhenologicalEvolution(params) {
        return client.client
            .get(`${this.path}/phenological_evolution?crop_cycle_id=${params.cycle}&format=${params.format}`,
                {responseType: 'arraybuffer'}
            );
    }

    getSupplies(params) {
        return client.client
            .get(`${this.path}/supplies?crop_cycle_id=${params.cycle}&format=${params.format}`,
                {responseType: 'arraybuffer'}
            );
    }

    getVarieties(params) {
        return client.client
            .get(`${this.path}/varieties?crop_cycle_id=${params.cycle}&format=${params.format}`,
                {responseType: 'arraybuffer'}
            );
    }

    getPlanedActivityRangeTime(params) {
        return client.client
            .get(`${this.path}/planned_activities_range_time?crop_cycle_id=${params.cycle}&start_date=${params.start}&end_date=${params.end}&format=${params.format}`,
                {responseType: 'arraybuffer'}
            );
    }

    getPlanedActivityCross(params) {
        return client.client
            .post(`${this.path}/planned_activities_cross`, params, {responseType: 'arraybuffer'});
    }
}

export default new GenerateReportService()
