import * as types from './mutations-type.js';
import i18n from '@/plugins/i18n';

export default {
    [types.RESET](state) {
        state.diseasePlagueList = [];
        state.itemSelected = {...state.defaultItem};
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
    },
    [types.DISEASE](state, data) {
        let list = [];
        data.forEach((l) => {
            list = [].concat(list, l.diseaseExposureVariantsList.map((t) => ({
                type: 'disease',
                name: t.causalAgent.name,
                ...t,
                disease: {
                    id: l.id,
                    name: l.name,
                    cycle: l.cycle,
                    causes: l.causes,
                    description: l.description,
                    scientificName: t.causalAgent.name,
                    fieldDistribution: l.fieldDistribution,
                    inoculumSources: l.inoculumSources,
                    diseaseType: l.diseaseType,
                    disseminationPathwayList: l.disseminationPathwayList,
                    disseminationPenetrationPathWayList: l.disseminationPenetrationPathWayList,
                    penetrationPathWayList: l.penetrationPathWayList,
                }
            })));
        });

        state.diseaseList = _.map(_.groupBy(list, 'crop.cropName'), (d, n) => ({
            id: d[0].crop.id, name: n, type: 'disease',
            children: _.map(_.groupBy(d, 'cropStage.name'), (e, k) => ({
                id: e[0].cropStage.id, name: k, stage: e[0].cropStage,
                children: _.map(_.groupBy(e, 'damageLocation'), (i, j) => ({
                    id: Math.random(), name: i18n.t('diseaseDamageVariants.select.' + j), damage: j,
                    children: i.map(n => ({name: n.causalAgent.name, ...n}))
                }))
            }))
        }));

        state.diseasePlagueList = state.diseasePlagueList.concat(list);
    },
    [types.PLAGUE](state, data) {
        let list = [];
        data.forEach((p) => {
            list = [].concat(list, p.plagueDamageVariantsList.map((t) => ({
                type: 'plague',
                name: t.plague.name,
                ...t,
                plague: {
                    id: p.id,
                    name: p.name,
                    image: p.image,
                    imageType: p.imageType,
                    commonName: p.commonName,
                    description: p.description,
                    scientificName: p.scientificName,
                    controlDescription: p.controlDescription
                }
            })));
        });

        state.plagueList = _.map(_.groupBy(list, 'crop.cropName'), (d, n) => ({
            id: d[0].crop.id, name: n, type: 'plague',
            children: _.map(_.groupBy(d, 'cropStage.name'), (e, k) => ({
                id: e[0].cropStage.id, name: k, stage: e[0].cropStage,
                children: _.map(_.groupBy(e, 'plagueDamage.damageLocation'), (i, j) => ({
                    id: Math.random(), name: i18n.t('plagueDamage.select.' + j), damage: j,
                    children: i.map(n => ({name: n.plague.name, ...n}))
                }))
            }))
        }));
        state.diseasePlagueList = state.diseasePlagueList.concat(list);
    }
}
