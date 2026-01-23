import * as types from './mutations-type.js';

export default {
    [types.GET_TOKEN](state, data) {
        const report = data[0];
        state.config.id = report.dashboardId;
        state.config.embedUrl = report.embedUrl;
        state.config.accessToken = report.accessToken;
    }
}
