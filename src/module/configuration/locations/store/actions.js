import * as _ from 'lodash';
import i18n from '@/plugins/i18n';
import * as turf from '@turf/turf';
import * as types from './mutations-type';
import FarmsService from '@/services/FarmsService';
import LocationsService from '@/services/LocationsService';

export default {
    async fetchListLocationsAll({commit}) {
        try {
            const {data} = await LocationsService.listAll();
            commit(types.SET_ALL_LOCATIONS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.listError'), type: 'error'});
            }
        }
    },
    async fetchListLocations({commit}) {
        try {
            const {data} = await LocationsService.list();
            commit(types.SET_ALL_LOCATIONS_LIST, data)
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.listError'), type: 'error'});
            }
        }
    },
    async createLocations({commit}, data) {
        delete data.id;
        LocationsService.create(data)
            .then((resp) => {
                commit(types.ADD_ALL_LOCATIONS_LIST, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.save')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.saveError'), type: 'error'});
            }
        });
    },
    async editLocations({commit}, data) {
        LocationsService.edit(data)
            .then((resp) => {
                commit(types.EDIT_ALL_LOCATIONS_ITEM, resp.data);
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteLocations({commit}, id) {
        try {
            const {data} = await LocationsService.delete(id);
            commit(types.DELETE_ALL_LOCATIONS_ITEM, id);
            this.dispatch('general/showNotify', {text: i18n.t('locations.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('locations.notification.errorError'), type: 'error'});
            }
        }
    },
    async importLocations({commit, state}) {
        this.dispatch('general/showLoading');
        const mapping = state.itemSelected.mapping;
        const idFazenda = state.farms.id;
        const cdFazenda = state.farms.code;
        const nomeFazenda = state.farms.name;
        const geoJsonUnit = {
            type: 'FeatureCollection',
            features: state.itemSelected.upload.geoJsonUnit.features.map((e, k) => {
                const areaTotal = mapping.areaTotal.id === 0 ?
                    (this.turf.area(e) / 10000).toFixed(6) :
                    e.properties[mapping.areaTotal.name];

                let cdTalhao = mapping.cdTalhao.id === 0 ?
                    (k + 1).toString() : e.properties[mapping.cdTalhao.name];
                const indexTal = cdTalhao.indexOf('.');
                if (indexTal !== -1) {
                    cdTalhao = cdTalhao.slice(0, indexTal);
                }

                let cdZona = mapping.cdZona.id === 0 ? mapping.ccdZona : e.properties[mapping.cdZona.name];
                const indexZona = cdZona.indexOf('.');
                if (indexZona !== -1) {
                    cdZona = cdZona.slice(0, indexZona);
                }

                const descTalhao = mapping.descTalhao.id === 0 ?
                    mapping.cdescTalhao : e.properties[mapping.descTalhao.name];

                e.properties = {nomeFazenda, cdFazenda, areaTotal, cdTalhao, cdZona, descTalhao}
                return e;
            })
        };

        const refactorGeoJson = {type: 'FeatureCollection', features: []};
        _.forEach(_.groupBy(geoJsonUnit.features, 'properties.cdZona'),
            (z) => _.forEach(_.groupBy(z, 'properties.cdFazenda'),
                (f) => _.forEach(_.groupBy(f, 'properties.cdTalhao'),
                    (t) => {
                        if (t.length === 1) {
                            refactorGeoJson.features.push(t[0]);
                        } else {
                            refactorGeoJson.features.push({
                                type: 'Feature',
                                properties: {...t[0].properties},
                                geometry: {
                                    type: 'MultiPolygon',
                                    coordinates: t.map((m) => m.geometry.coordinates)
                                }
                            });
                        }
                    })));
        state.itemSelected.upload.geoJsonUnit = JSON.stringify(refactorGeoJson);
        FarmsService.uploadFarm({
            farmId: idFazenda,
            geoJsonFields: state.itemSelected.upload.geoJsonUnit,
            latitude: state.itemSelected.upload.latitude,
            longitude: state.itemSelected.upload.longitude,
        }).then(({data}) => {
            this.dispatch('login/refreshProfile');
            this.commit('locations/SET_NEW_LOCATIONS_LIST', data);
            this.dispatch('general/showNotify', {text: i18n.t('locations.notification.save')});
            this.dispatch('general/hideLoading');

        }).catch(() =>{
            this.dispatch('general/hideLoading');
            this.dispatch('general/showNotify', {text: i18n.t('locations.notification.errorError'), type: 'error'});
        });
    },
    reset({commit}) {
        commit(types.RESET);
    },
    locationDialog({commit}, farm) {
        commit(types.LOCATIONS_DIALOG, farm);
    }
}
