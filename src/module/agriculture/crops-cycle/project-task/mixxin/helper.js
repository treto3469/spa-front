import * as _ from 'lodash';
import moment from 'moment';
import i18n from '@/plugins/i18n';

export default class Helper {
    static transformGantt(action = [], result, group, parentId) {
        const start = _.sortBy(action, 'expectedStartDate');
        const end = _.sortBy(action, 'expectedEndDate');
        result.push({
            id: parentId,
            label: i18n.t('notify.taskStatus.' + group),
            start: start[0].expectedStartDate,
            duration: moment(end[end.length - 1].expectedEndDate).diff(start[0].expectedStartDate),
            progress: _.sumBy(start, 'progress') / start.length,
            type: 'project',
            collapsed: true,
            style: {base: {fill: '#294cae', stroke: '#294cae'}}
        });
        start.forEach((e) => {
            const closeTask = e.taskStatus === 'Working';
            const color = {base: {fill: '#4CAF50', stroke: '#4CAF50'}};
            if (e.timeTaskStatus === 'Warning') {
                color.base = {fill: '#E8E800', stroke: '#E8E800'};
            } else if (e.timeTaskStatus === 'Delayed') {
                color.base = {fill: '#E83B36', stroke: '#E83B36'};
            }

            result.push({
                id: e.id,
                label: e.title,
                start: e.expectedStartDate,
                duration: moment(e.expectedEndDate).diff(e.expectedStartDate),
                actions: '<i class="v-icon mr-2 mdi mdi-dots-grid theme--light"></i>',
                closeTask: closeTask,
                progress: e.progress,
                type: 'task',
                parentId: parentId,
                style: color
            });
        });
        return result;
    }
}