import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import ProjectTaskService from '@/services/ProjectTaskService';

export default {
    async fetchListProjectTasks({commit}) {
        try {
            const {data} = await ProjectTaskService.listAll();
            commit(types.SET_PROJECT_TASK_LIST, data);
        } catch (error) {
            if (error.message !== 'cancelRequest')
                this.dispatch('general/showNotify', {
                    text: i18n.t('projectsTasks.notification.listError'),
                    type: 'error'
                });
        }
    },
    async createProjectTasks({commit}, data) {
        delete data.id;
        ProjectTaskService.create(data)
            .then((resp) => {
                commit(types.ADD_PROJECT_TASK_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('projectsTask.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('projectsTask.notification.saveError'),
                    type: 'error'
                });
            }
        });
    },
    async editProjectTasks({commit}, data) {
        ProjectTaskService.edit(data)
            .then((resp) => {
                commit(types.EDIT_PROJECT_TASK_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('projectsTask.notification.edit')});
            }).catch((error) => {
                console.log(error)
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('projectsTask.notification.editError'),
                    type: 'error'
                });
            }
        });
    },
    async deleteProjectTasks({commit}, id) {
        try {
            const {data} = await ProjectTaskService.delete(id);
            commit(types.DELETE_PROJECT_TASK_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('projectsTask.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {
                    text: i18n.t('projectsTask.notification.errorError'),
                    type: 'error'
                });
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    },
    copyItem({commit}, item) {
        commit(types.COPY_TASK_GANTT, item.id);
    },
    changeCropCycle({commit}, data) {
        commit(types.CHANGE_CROP_CYCLE, data);
    }
}
