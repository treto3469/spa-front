import i18n from '@/plugins/i18n';

export default {
    isLoading: state => state.loading,
    layout: state => state.layout,
    sgpa: state => state.globalConfig.sgpaConnected,
    globalConfig: state => state.globalConfig,
    defaultCurrency: state => state.globalConfig.defaultCurrency,
    money: state => state.money,
    options: () => {
        return {
            tabDateTitle: 'Data',
            tabTimeTitle: 'Hora',
            locale: 'pt-BR',
            format: 'DD/MM/YYYY',
            icon: '',
            iconTime: '',
            backgroundColor: 'grey darken-3',
            closeOnDateClick: false,
            useSeconds: false,
            clearable: false
        }
    },
    mapConfig: () => {
        return {
            sources: [{id: 'LocationsSource', typeSource: 'geojson', data: {type: 'FeatureCollection', features: []}}],
            layers: [
                {id: 'LocationsLayer', typeLayers: 'fill', source: 'LocationsSource'},
                {id: 'LocationsNamesLayer', typeLayers: 'symbol', source: 'LocationsSource'},
                {id: 'LocationsWithout_use', typeLayers: 'fill', source: 'LocationsSource', filter: 'state'},
                {
                    id: 'LocationsSelectedLayers',
                    typeLayers: 'fill-selected',
                    source: 'LocationsSource',
                    filter: 'state'
                },
            ],
            filters: [
                {layer: 'LocationsSelectedLayers', property: 'selected', value: 'true'},
            ]
        }
    },
    requireRules: () => {
        const rules = [];
        const required = (v) => !!v || i18n.t('general.rules.required');
        rules.push(required);
        return rules;
    },
    lengthRules: () => (limit) => {
        const rules = [];
        const required = (v) => !!v || i18n.t('general.rules.required');
        rules.push(required);
        const length = (v) => (v || '').length <= limit || i18n.t('general.rules.length', {limit: limit});
        rules.push(length);
        return rules;
    },
    minRules: () => (limit) => {
        const rules = [];
        const required = (v) => !!v || i18n.t('general.rules.required');
        rules.push(required);
        const length = (v) => (v || '').length >= limit || i18n.t('general.rules.lengthMin', {limit: limit});
        rules.push(length);
        return rules;
    },
    confirmPasswordRules: () => (limit, newP) => {
        const rules = [];
        const required = (v) => !!v || i18n.t('general.rules.required');
        rules.push(required);
        const length = (v) => (v || '').length >= limit || i18n.t('general.rules.lengthMin', {limit: limit});
        rules.push(length);
        const confirm = (v) => v === newP || i18n.t('general.rules.passMisMatch');
        rules.push(confirm);
        return rules;
    },
    selectRule() {
        const rules = [];
        const required = (v) => (!!v && Object.entries(v).length !== 0) || i18n.t('general.rules.required');
        rules.push(required);
        return rules;
    },
    multiSelectRule() {
        const rules = [];
        const select = (v) => (v && v.length !== 0) || i18n.t('general.rules.multiSelectRule');
        rules.push(select);
        return rules;
    },
    integerRule() {
        const rules = [];
        const reg = /^\d+$/;
        const integer = (v) => reg.test(v) || i18n.t('general.rules.numberInteger');
        rules.push(integer);
        return rules;
    },
    intThanZeroRule() {
        const rules = [];
        const reg = /^\d+$/;
        const integer = (v) => (reg.test(v) && v > 0) || i18n.t('general.rules.numberIntegerThanZero');
        rules.push(integer);
        return rules;
    },
    factionRule() {
        const rules = [];
        const reg = /^[0-9]*(\.?[0-9]{1,15})$/;
        const integer = (v) => reg.test(v) || i18n.t('general.rules.numberFraction');
        rules.push(integer);
        return rules;
    },
    dynamicRules: () => (arg) => {
        const rules = [];
        arg.forEach((r) => {
            switch (r) {
                case 'required' :
                    const required = (v) => !!v || i18n.t('general.rules.required');
                    rules.push(required);
                    break;
                case 'select' :
                    const select = (v) => (!!v && Object.entries(v).length !== 0) || i18n.t('general.rules.required');
                    rules.push(select);
                    break;
                case 'multiple' :
                    const multiple = (v) => (v && v.length !== 0) || i18n.t('general.rules.multiSelectRule');
                    rules.push(multiple);
                    break;
                case 'integer' :
                    const reg = /^\d+$/;
                    const integer = (v) => reg.test(v) || i18n.t('general.rules.numberInteger');
                    rules.push(integer);
                    break;
                case 'thanZero' :
                    const thanZero = (v) => (v > 0) || i18n.t('general.rules.numberIntegerThanZero');
                    rules.push(thanZero);
                    break;
                case 'fraction' :
                    const regF = /^[0-9]*(\.?[0-9]{1,15})$/;
                    const faction = (v) => regF.test(v) || i18n.t('general.rules.numberFraction');
                    rules.push(faction);
                    break;
                case 'maxValue' :
                    const maxValue = (v) => (v <= 100) || i18n.t('general.rules.numberInteger');
                    rules.push(maxValue);
                    break;
            }
        });
        return rules;
    },
    stateLocationEnum() {
        return [
            {text: i18n.t('general.select.planningCycle'), value: 'Planning_cycle'},
            {text: i18n.t('general.select.withoutUse'), value: 'Without_use'},
            {text: i18n.t('general.select.inProduction'), value: 'In_production'}
        ]
    },
    expand: state => state.expand
}
