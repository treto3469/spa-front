import * as _ from 'lodash';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';
import FarmsService from '@/services/FarmsService';

export default {
    async fetchListFarms({commit}) {
        try {
            const {data} = await FarmsService.listAll();
            commit(types.SET_FARM_LIST, data);
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.listError'), type: 'error'});
            }
        }
    },
    async createFarms({state, commit}, data) {
        delete data.id;
        if (state.itemSelected.upload.file && state.itemSelected.upload.file instanceof File) {
            const mapping = state.itemSelected.mapping;
            const geoJsonUnit = {
                type: 'FeatureCollection',
                features: state.itemSelected.upload.geoJsonUnit.features.map((e, k) => {
                    const nomeFazenda = mapping.nomeFazenda.id === 0 ?
                        state.itemSelected.name : e.properties[mapping.nomeFazenda.name];

                    const cdFazenda = mapping.cdFazenda.id === 0 ?
                        state.itemSelected.code : e.properties[mapping.cdFazenda.name];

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
            if (mapping.nomeFazenda.id !== 0) {
                state.itemSelected.name = geoJsonUnit.features[0].properties.nomeFazenda;
            }
            if (mapping.cdFazenda.id !== 0) {
                state.itemSelected.code = geoJsonUnit.features[0].properties.cdFazenda;
            }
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
        }

        FarmsService.create({
            name: state.itemSelected.name,
            code: state.itemSelected.code,
            description: state.itemSelected.description,
        }).then((resp) => {
            const data = {
                ...resp.data,
                latitude: state.itemSelected.upload.latitude,
                longitude: state.itemSelected.upload.longitude
            };

            if (state.itemSelected.upload.file) {
                FarmsService.uploadFarm({
                    farmId: resp.data.id,
                    geoJsonFields: state.itemSelected.upload.geoJsonUnit,
                    latitude: state.itemSelected.upload.latitude,
                    longitude: state.itemSelected.upload.longitude,
                }).then((r) => {
                    commit(types.ADD_FARM_LIST, data);
                    this.dispatch('login/refreshProfile');
                    this.commit('locations/SET_ALL_LOCATIONS_LIST', r.data);
                    this.dispatch('general/showNotify', {text: i18n.t('farms.notification.save')});
                    this.dispatch('general/hideLoading');
                });
            } else {
                commit(types.ADD_FARM_LIST, data);
                this.dispatch('login/refreshProfile');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.save')});
                this.dispatch('general/hideLoading');
            }
        }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.saveError'), type: 'error'});
            }
        });
    },
    async editFarms({commit}, data) {
        FarmsService.edit(data)
            .then((resp) => {
                commit(types.EDIT_FARM_ITEM, resp.data);
                this.dispatch('login/refreshProfile');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.edit')});
            }).catch((error) => {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.editError'), type: 'error'});
            }
        });
    },
    async deleteFarms({commit}, id) {
        try {
            const {data} = await FarmsService.delete(id);
            commit(types.DELETE_FARM_ITEM, id);
            this.dispatch('login/refreshProfile');
            this.dispatch('general/showNotify', {text: i18n.t('farms.notification.error')});
        } catch (error) {
            if (error.message !== 'cancelRequest') {
                this.dispatch('general/hideLoading');
                this.dispatch('general/showNotify', {text: i18n.t('farms.notification.errorError'), type: 'error'});
            }
        }
    },
    reset({commit}) {
        commit(types.RESET);
    }
}
