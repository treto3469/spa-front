import ReportDashBoardService from '@/services/ReportDashBoardService';
import GenerateReportService from '@/services/GenerateReportService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

const generateFile = (data, format) => {
    const contentTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];
    const file = new Blob([data], {type: contentTypes[format]});
    window.open(window.URL.createObjectURL(file), '_blank');
};

export default {
    async getAllCycles({commit}) {
        try {
            const {data} = await ReportDashBoardService.getAllCycles();
            commit(types.GET_ALL_CYCLE, data);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.cycleError'), type: 'error'});
        }
    },
    async taskStatusByCycles({commit}) {
        try {
            const {data} = await ReportDashBoardService.taskStatusByCycles();
            commit(types.TASK_STATUS_BY_CYCLES, data);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getReportPlannedActivities({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getPlannedActivities({
                    cycle: report.cycle.id,
                    general: report.report.general,
                    format: report.format
                });
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getPhenologicalEvolution({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getPhenologicalEvolution({cycle: report.cycle.id, format: report.format});
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getSupplies({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getSupplies({cycle: report.cycle.id, format: report.format});
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getVarieties({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getVarieties({cycle: report.cycle.id, format: report.format});
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getPlanedActivityRangeTime({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getPlanedActivityRangeTime({
                    cycle: report.cycle.id,
                    start: report.dates[0],
                    end: report.dates[1],
                    format: report.format
                });
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    },
    async getPlanedActivityCross({commit}, report) {
        this.dispatch('general/showLoading');
        try {
            const {data} = await GenerateReportService
                .getPlanedActivityCross({
                    cropCycleId: report.cycle.id,
                    locationList: report.locations.map((m) => m.id),
                    stateList: report.states.map((m) => m.id),
                    format: report.format
                });
            this.dispatch('general/hideLoading');
            generateFile(data, report.format);
        } catch (e) {
            this.dispatch('general/showNotify', {text: i18n.t('report.notification.taskError'), type: 'error'});
        }
    }
}
