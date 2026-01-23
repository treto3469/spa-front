import * as _ from 'lodash';
import helper from '../mixxin/helper'
import * as types from './mutations-type.js';

export default {
    [types.SET_PROJECT_TASK_LIST](state, data) {
        state.projectTaskList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.tasks = [];
        state.tasksCalendar = [];
        state.projectTaskList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.ADD_PROJECT_TASK_LIST](state, data) {
        state.projectTaskList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        this.commit('projectsTask/UPDATE_GANTT');
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_PROJECT_TASK_ITEM](state, data) {
        state.editOrAdd = false;
        state.completeTask = false;
        const itemIndex = state.projectTaskList.findIndex(o => o.id === data.id);
        const editedItem = {...state.projectTaskList[itemIndex], ...data};
        state.projectTaskList.splice(itemIndex, 1, editedItem);
        state.itemSelected = {...state.defaultItem};
        this.commit('projectsTask/UPDATE_GANTT');
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_PROJECT_TASK_ITEM](state, data) {
        state.projectTaskList = state.projectTaskList.filter(o => o.id !== data);
        this.commit('projectsTask/UPDATE_GANTT');
        this.dispatch('general/hideLoading');
    },
    [types.UPDATE_BILLS_MATERIALS](state, data) {
        if (data.id) {
            const task = state.projectTaskList.find(o => o.id === data.id)
            task.itemList =
                [].concat(data.equipmentRequiredList, data.materialProducedList, data.materialRequiredList);
        } else {
            state.itemSelected.itemList =
                [].concat(data.equipmentRequiredList, data.materialProducedList, data.materialRequiredList);
        }
    },
    [types.UPDATE_APPOINTMENT_LIST](state, data) {
        const task = state.projectTaskList.find(o => o.id === data.id)
        task.taskAppointmentList = data.taskAppointmentList;
        state.itemSelected = {...state.defaultItem};
    },
    [types.CHANGE_CROP_CYCLE](state, data) {
        if (typeof data === 'number') {
            if (state.cycleSelected.id === data) {
                state.cycleSelected = {project: {id: '', startDate: '', endDate: ''}, locationList: []};
                state.tasks = [];
            }
        } else {
            state.cycleSelected = data;
            this.commit('projectsTask/UPDATE_GANTT');
        }
    },
    [types.UPDATE_GANTT](state) {
        let result = [];
        const filterTask = state.projectTaskList
            .filter((f) => f.project.id === state.cycleSelected.project.id);
        this.commit('projectsTask/UPDATE_CALENDAR', filterTask)
        const {Open, Working, Closed, Canceled} = _.groupBy(filterTask, 'taskStatus');

        if (Working) {
            result = helper.transformGantt(Working, result, 'Working', 0);
        }
        if (Open) {
            result = helper.transformGantt(Open, result, 'Open', 1);
        }
        if (Closed) {
            result = helper.transformGantt(Closed, result, 'Closed', 2);
        }
        if (Canceled) {
            result = helper.transformGantt(Canceled, result, 'Canceled', 3);
        }
        state.tasks = result;
    },
    [types.UPDATE_CALENDAR](state, filterTask) {
        const list = [];
        filterTask.forEach((t) => {
            list.push({
                id: t.id,
                name: t.title,
                start: t.expectedStartDate.split('T')[0],
                end: t.expectedEndDate.split('T')[0],
                color: t.timeTaskStatus === 'InTime' ? '#4CAF50' : t.timeTaskStatus === 'Warning' ? '#E8E800' : '#e83b36',
                timed: false,
                closeTask: t.taskStatus === 'Working'
            });
        });
        state.tasksCalendar = list;
    },
    [types.EDIT_TASK_GANTT](state, id) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = false;
        const item = state.projectTaskList.find((f) => f.id === id);
        state.itemSelected = {
            ...item, locationList: item.locationList.map((m) => {
                return {...m, location: this.getters['locations/locationsList'].find((f) => f.id === m.location.id)};
            })
        };
        this.commit('projectsBill/SET_BILL_MATERIAL_LIST', state.itemSelected);
    },
    [types.COPY_TASK_GANTT](state, id) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
        const task = {
            ...state.projectTaskList.find((f) => f.id === id),
            comments: '',
            description: '',
            progress: 0,
            taskStatus: 'Open',
            taskAppointmentList: []
        };
        task.locationList = task.locationList.map((m) => ({
            location: this.getters['locations/locationsList'].find((f) => f.id === m.location.id),
            progress: 0, planArea: m.planArea
        }));
        delete task.id;
        state.itemSelected = task;
    },
    [types.APPOINTMENT_TASK_GANTT](state, id) {
        const item = state.projectTaskList.find((f) => f.id === id);
        state.itemSelected = {
            ...item, locationList: item.locationList.map((m) => {
                return {...m, location: this.getters['locations/locationsList'].find((f) => f.id === m.location.id)};
            })
        };
        this.commit('appointment/SET_APPOINTMENT_LIST', state.itemSelected);
    },
    [types.SET_COMPLETE_TASK](state, id) {
        state.itemSelected = state.projectTaskList.find((f) => f.id === id);
        state.completeTask = true;
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        state.completeTask = false;
        if (oldState.id) {
            const itemIndex = state.projectTaskList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.projectTaskList[itemIndex], ...oldState};
            state.projectTaskList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
    }
}
