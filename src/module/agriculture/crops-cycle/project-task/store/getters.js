import i18n from '@/plugins/i18n';
import store from '@/store';
import moment from 'moment';

export default {
    projectTaskList: state => {
        return (state.cycleSelected.project.id === '' ?
            [] : state.projectTaskList.filter((f) => f.project.id === state.cycleSelected.project.id))
            .map((c) => ({
                ...c, locationList: c.locationList.map((m) => {
                    return {
                        ...m,
                        location: store.getters['locations/locationsList']
                            .find((f) => f.id === m.location.id)
                    };
                })
            }));
    },
    projectTaskListAll: state => state.projectTaskList,
    addButton: state => state.addButton,
    cycleSelected: state => state.cycleSelected,
    tasks: state => state.tasks,
    tasksCalendar: state => state.tasksCalendar,
    headers() {
        return [
            {text: i18n.t('projectsTask.table.titleT'), align: 'left', value: 'title',},
            {text: i18n.t('projectsTask.table.expectedStartDate'), value: 'expectedStartDate'},
            {text: i18n.t('projectsTask.table.expectedEndDate'), value: 'expectedEndDate'},
            {text: i18n.t('projectsTask.table.expectedTime'), value: 'expectedTime', align: 'center'},
            {text: i18n.t('projectsTask.table.priority'), value: 'priority'},
            {text: i18n.t('projectsTask.table.taskStatus'), value: 'taskStatus'},
            {text: '', value: 'action', sortable: false, align: 'right', width: 230},
        ]
    },
    taskStatusEnum() {
        return [
            {text: i18n.t('projectsTask.select.Open'), value: 'Open'},
            {text: i18n.t('projectsTask.select.Working'), value: 'Working'},
            {text: i18n.t('projectsTask.select.Closed'), value: 'Closed'},
            {text: i18n.t('projectsTask.select.Canceled'), value: 'Canceled'}
        ]
    },
    priorityTaskEnum() {
        return [
            {text: i18n.t('projectsTask.select.Low'), value: 'Low'},
            {text: i18n.t('projectsTask.select.Medium'), value: 'Medium'},
            {text: i18n.t('projectsTask.select.High'), value: 'High'},
            {text: i18n.t('projectsTask.select.Urgent'), value: 'Urgent'},
        ]
    },
    startDateRule() {
        const rules = [];
        const select = (v) => (moment(v).isBefore(new Date())) || i18n.t('general.rules.required');
        rules.push(select);
        return rules;
    },
    endDateRule() {
        const rules = [];
        const select = (v) => (moment(v).isBefore(new Date())) || i18n.t('general.rules.required');
        rules.push(select);
        return rules;
    },
    options() {
        return {
            maxRows: 14,
            calendar: {
                hour: {display: false}
            },
            taskList: {
                columns: [
                    {
                        id: 1,
                        label: i18n.t('projectsTask.fields.description'),
                        value: 'label', width: 200, expander: true
                    },
                    {
                        id: 2,
                        label: i18n.t('projectsTask.fields.expectedStartDate'),
                        value: task => moment.utc(task.start).format('DD-MM-YYYY'),
                        width: 78,
                        style: {
                            'task-list-header-label': {
                                'text-align': 'center',
                                width: '100%'
                            },
                            'task-list-item-value-container': {
                                'text-align': 'center',
                                width: '100%'
                            }
                        }
                    },
                    {
                        id: 3,
                        label: i18n.t('projectsTask.table.action'),
                        html: true, value: 'actions', width: 70,
                        style: {
                            'task-list-header-label': {
                                'text-align': 'center',
                                width: '100%'
                            },
                            'task-list-item-value-container': {
                                'text-align': 'center',
                                width: '100%'
                            }
                        }
                    }
                ]
            }
        }
    },
    time: () => [
        {text: i18n.t('projectsTask.select.day'), value: 'day'},
        {text: i18n.t('projectsTask.select.week'), value: 'week'},
        {text: i18n.t('projectsTask.select.month'), value: 'month'},
    ]
}
