import i18n from '@/plugins/i18n';

export default {
    listAgriculture: state => state.listAgriculture,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('agricultureCriteria.table.name'), sortable: true, align: 'left', value: 'name'},
            {
                text: i18n.t('agricultureCriteria.table.group'),
                sortable: true, align: 'left', value: 'criteriaTypeList'
            },
            {text: i18n.t('agricultureCriteria.table.mod'), sortable: true, align: 'left', value: 'modified'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    items() {
        return [
            {state: i18n.t('agricultureCriteria.select.Water'), value: 'Water'},
            {state: i18n.t('agricultureCriteria.select.Soil'), value: 'Soil'},
            {state: i18n.t('agricultureCriteria.select.Plant'), value: 'Plant'},
            {state: i18n.t('agricultureCriteria.select.Weather'), value: 'Weather'},
            {state: i18n.t('agricultureCriteria.select.Fertilizer'), value: 'Fertilizer'},
            {state: i18n.t('agricultureCriteria.select.Texture'), value: 'Texture'}
        ];
    }
}
