import AuthService from '@/services/AuthService';
import GettingStartedService from '@/services/GettingStartedService';
import i18n from '@/plugins/i18n';
import * as types from './mutations-type.js';

export default {
    async fetchGlobalConfig({commit}) {
        try {
            const {data} = await GettingStartedService.globalConfig();
            commit(types.SET_GLOBAL_CONFIG, data)
        } catch (error) {
            this.dispatch('general/showNotify', {
                text: i18n.t('gettingStarted.notification.globalError'),
                type: 'error'
            });
        }
    },
    async step1({commit, state}) {
        state.dialog = true;
        GettingStartedService.step1(state.itemSelected.step1)
            .then(() => {
                commit(types.ADD_STEP1);
                this.dispatch('currency/fetchListCurrency');
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step1')});
            }).catch(() => {
            state.dialog = false;
            this.dispatch('general/showNotify', {
                text: i18n.t('gettingStarted.notification.step1Error'),
                type: 'error'
            });
        });
    },
    async step2({commit, state}) {
        state.dialog = true;
        state.sgpaConnected = state.itemSelected.step2.sgpaConnected;
        GettingStartedService.step2(state.itemSelected.step2)
            .then(() => {
                commit(types.ADD_STEP2);
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step2')});
            }).catch(() => {
            state.dialog = false;
            this.dispatch('general/showNotify', {
                text: i18n.t('gettingStarted.notification.step2Error'),
                type: 'error'
            });
        });
    },
    async step3({state}) {
        state.dialog = true;
        if (state.itemSelected.step3.file && state.itemSelected.step3.file instanceof File) {
            const mapping = state.itemSelected.step3.mapping;
            const geoJsonUnit = {
                type: 'FeatureCollection',
                features: state.itemSelected.step3.geoJsonUnit.features.map((e, k) => {
                    const nomeFazenda = mapping.nomeFazenda.id === 0 ?
                        state.itemSelected.step3.defaultUnitCode.name :
                        e.properties[mapping.nomeFazenda.name];

                    const cdFazenda = mapping.cdFazenda.id === 0 ?
                        state.itemSelected.step3.defaultUnitCode.unitCode :
                        e.properties[mapping.cdFazenda.name];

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
                state.itemSelected.step3.defaultUnitCode.name = geoJsonUnit.features[0].properties.nomeFazenda;
            }
            if (mapping.cdFazenda.id !== 0) {
                state.itemSelected.step3.defaultUnitCode.unitCode = geoJsonUnit.features[0].properties.cdFazenda;
            }
            state.itemSelected.step3.geoJsonUnit = JSON.stringify(geoJsonUnit);
        }
        GettingStartedService.step3(state.itemSelected.step3)
            .then(() => {
                state.dialog = false;
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step42')});
                setTimeout(() => window.location.href = '/login', 1000);
            })
            .catch((e) => {
                this.dispatch('general/showNotify', {
                    text: i18n.t('gettingStarted.notification.step42Error'),
                    type: 'error'
                });
            });

    },
    /**
     * @deprecated [#1] since version 0.1 [#2].
     * [#3] Will be deleted in version 0.2 with step5.
     * @param {array} objects - array buffer
     */
    async step4({state}) {
        let farms = [];
        state.stepper === 3 ?
            farms = state.itemSelected.step3.unitList :
            farms = state.itemSelected.step3.unitList
                .map((f) => {
                    return {...f, unitCode: f.code}
                });
        const data = await GettingStartedService.mapDecoder(farms);
        this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step4')});
        const locationGeoJson = [];
        data.forEach((o) => {
            const geo = geobuf.decode(new Pbf(o.data));
            locationGeoJson.push(JSON.stringify(geo));
        });
        this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step41')});
        /*GettingStartedService.step4({locationGeoJson: locationGeoJson})
            .then(() => {
                state.dialog = false;
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step42')});
                setTimeout(() => window.location.href = '/login', 1000);
            })
            .catch(() => {
                this.dispatch('general/showNotify', {
                    text: i18n.t('gettingStarted.notification.step42Error'),
                    type: 'error'
                });
            });*/
    },
    async step5({state}) {
        state.dialog = true;
        GettingStartedService.step2(state.itemSelected.step2)
            .then(() => {
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.step43')});
                setTimeout(() => {
                    state.dialog = false;
                    window.location.href = '/login';
                }, 1000);
            }).catch(() => {
            this.dispatch('general/showNotify', {
                text: i18n.t('gettingStarted.notification.step2Error'),
                type: 'error'
            });
        });
    },
    async checkLogin({commit, state}, data) {
        state.loading = true;
        AuthService.login(data)
            .then((resp) => {
                commit(types.CHECK_LOGIN, resp.data);
                state.itemSelected.step3.password = data.password;
                this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.check')});
                if (state.sgpaConnected) {
                    GettingStartedService.unitsUser(resp.data.token)
                        .then((resp) => {
                            commit(types.UNITS_USER, resp.data);
                            this.dispatch('general/showNotify', {text: i18n.t('gettingStarted.notification.units')});
                            state.loading = false;
                        })
                        .catch(err => {
                            this.dispatch('general/showNotify', {
                                text: i18n.t('gettingStarted.notification.unitError'),
                                type: 'error'
                            });
                            state.loading = false;
                        });
                } else {
                    state.loading = false;
                    localStorage.setItem('token', resp.data.token);
                }
            })
            .catch((err) => {
                this.dispatch('general/showNotify', {
                    text: i18n.t('gettingStarted.notification.loginError'),
                    type: 'error'
                });
                state.loading = false;
            });
    }
}
