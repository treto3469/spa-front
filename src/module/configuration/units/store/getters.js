import i18n from '@/plugins/i18n';

export default {
    unitsList: state => state.unitsList,
    basicUnits: state => state.basicUnits,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('units.table.name'), align: 'left', value: 'name'},
        {text: i18n.t('units.table.code'), value: 'code'},
        {text: i18n.t('units.table.measurementUnitGroup'), value: 'measurementUnitGroup.name'},
        {text: i18n.t('units.table.baseMeasurementUnit'), value: 'baseMeasurementUnit.name'},
        {text: i18n.t('units.table.factor'), value: 'factor'},
        {text: i18n.t('units.table.isInteger'), value: 'isInteger'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 100}
    ],
}
