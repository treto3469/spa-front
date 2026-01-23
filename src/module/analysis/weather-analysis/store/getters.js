import i18n from '@/plugins/i18n';

export default {
    weatherList: state => state.weatherList,
    aviableCriteria: state => state.aviableCriteria,
    preListAgriElemByCriteria: (state) => (listAgriculture) => {
        const base = {
            id: '',
            name: '',
            collectionDateTime: '',
            laboratoryTestingDateTime: '',
            resultDateTime: '',
            comments: '',
            location: {},
            weatherParametersList: []
        };
        const listFilter = listAgriculture.filter((o) => o.criteriaTypeList.indexOf('Weather') !== -1);
        state.aviableCriteria = listAgriculture.filter((o) => o.criteriaTypeList.indexOf('Weather') === -1);
        base.weatherParametersList = listFilter.map((e) => {
            return {
                value: '',
                minimumPermissibleValue: '',
                maximumPermissibleValue: '',
                agricultureAnalysisCriteria: e
            };
        });
        return base;
    },
    headers() {
        return [
            {
                text: i18n.t('weatherAnalysis.table.name'), align: 'left',
                sortable: false, value: 'agricultureAnalysisCriteria.name'
            },
            {text: i18n.t('weatherAnalysis.table.value'), align: 'left', sortable: false, value: 'value'},
            {
                text: i18n.t('weatherAnalysis.table.min'), align: 'left',
                sortable: false, value: 'minimumPermissibleValue'
            },
            {
                text: i18n.t('weatherAnalysis.table.max'), align: 'left',
                sortable: false, value: 'maximumPermissibleValue'
            },
            {text: '', align: 'left', sortable: false, value: 'action'},
        ];
    },
    formTitle: (state) => state.addButton === true ?
        i18n.t('weatherAnalysis.table.create') : i18n.t('weatherAnalysis.table.edit')
}
