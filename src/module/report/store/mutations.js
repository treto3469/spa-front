import * as _ from 'lodash';
import * as types from './mutations-type.js';

export default {
    [types.GET_ALL_CYCLE](state, data) {
        state.allCycles = data;
        setTimeout(() => this.commit('reportDashBoard/TASK_LINE_SELECTED'), 200);
        state.coin = this.getters['general/defaultCurrency'].symbol;
        this.commit('reportDashBoard/TASK_PIE_SELECTED');
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.TASK_PIE_SELECTED](state) {
        state.allCycles.forEach((s) => {
            const seriesData = {time: 0, warn: 0, delay: 0};
            const drillData = {time: [], warn: [], delay: []};

            const {InTime, Warning, Delayed} = _.groupBy(s.project.projectTaskList, 'timeTaskStatus')

            if (InTime) {
                seriesData.time = InTime.length;
                drillData.time = InTime.map(m => [m.title, 1]);
            }
            if (Warning) {
                seriesData.warn = Warning.length;
                drillData.warn = Warning.map(m => [m.title, 1]);
            }
            if (Delayed) {
                seriesData.delay = Delayed.length;
                drillData.delay = Delayed.map(m => [m.title, 1]);
            }
            state.seriesData.push({id: s.id, seriesData, drillData});
        });
    },
    [types.TASK_LINE_SELECTED](state) {
        state.allCycles.forEach((s) => {

            const lineChart = {
                categories: [],
                cost: [
                    {name: 'Plan', data: []},
                    {name: 'Real', data: []}
                ],
                area: [
                    {name: 'Plan', data: []},
                    {name: 'Real', data: []}
                ]
            };

            _.forEach(_.groupBy(s.project.projectTaskList, 'fieldTask.name'), (e, k) => {
                lineChart.categories.push(k);
                lineChart.cost[0].data.push(parseFloat(_.sumBy(e, 'planWorkerCost').toFixed(2)));
                lineChart.cost[1].data.push(parseFloat(_.sumBy(e, 'realWorkerCost').toFixed(2)));
                lineChart.area[0].data.push(parseFloat(_.sumBy(e, 'planArea').toFixed(2)));
                lineChart.area[1].data.push(parseFloat(_.sumBy(e, 'realArea').toFixed(2)));
            });
            state.lineCost.push({id: s.id, categories: lineChart.categories, cost: lineChart.cost});
            state.lineArea.push({id: s.id, categories: lineChart.categories, area: lineChart.area});
        });
    },
    reset(state) {
        state.allCycles = [];
        state.seriesData = [];
        state.lineArea = [];
        state.lineCost = [];
    }
}
