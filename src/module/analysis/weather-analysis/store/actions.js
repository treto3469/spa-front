import WeatherAnalysisService from '@/services/WeatherAnalysisService';
import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    async fetchListWeatherAnalysis({commit}) {
        try {
            const {data} = await WeatherAnalysisService.listAll();
            commit(types.SET_WEATHER_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest')
                toast.error(i18n.t('address.notification.listError'), {
                    queueable: true
                });
        }
    },
    async createWeatherAnalysis({commit, state}, toast) {
        delete state.itemSelected.id;
        WeatherAnalysisService.create(state.itemSelected)
            .then((resp) => {
                commit(types.ADD_WEATHER_LIST, resp.data);
                toast.success(i18n.t('weatherAnalysis.notification.save'), {
                    queueable: true
                });
            }).catch((error) => {
            if (error.message !== 'cancelRequest')
                toast.error(i18n.t('weatherAnalysis.notification.saveError'), {
                    queueable: true
                });
        });
    },
    async editWeatherAnalysis({commit, state}, toast) {
        WeatherAnalysisService.edit(state.itemSelected)
            .then((resp) => {
                commit(types.EDIT_WEATHER_ITEM, resp.data);
                toast.success(i18n.t('weatherAnalysis.notification.edit'), {
                    queueable: true
                });
            }).catch((error) => {
            if (error.message !== 'cancelRequest')
                toast.error(i18n.t('weatherAnalysis.notification.editError'), {
                    queueable: true
                });
        });
    },
    async deleteWeatherAnalysis({commit}, [id, toast]) {
        try {
            const {data} = await WeatherAnalysisService.delete(id);
            commit(types.DELETE_WEATHER_ITEM, id);
            toast.success(i18n.t('weatherAnalysis.notification.error'), {
                queueable: true
            });
        } catch (error) {
            if (error.message !== 'cancelRequest')
                toast.error(i18n.t('weatherAnalysis.notification.errorError'), {
                    queueable: true
                });
        }
    },
    reset({commit}) {
        commit(types.RESET)
    },
    deleteCriteria({commit}, data) {
        commit(types.DELETE_CRITERIA, data)
    },
    editCriteria({commit}, data) {
        commit(types.EDIT_CRITERIA, data)
    },
    addCriteria({commit}, data) {
        commit(types.ADD_CRITERIA, data)
    },
    resetCriteria({commit}) {
        commit(types.RESET_CRITERIA)
    }
}
