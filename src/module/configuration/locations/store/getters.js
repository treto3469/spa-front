import i18n from '@/plugins/i18n';

export default {
    locationsList: state => state.farms ?
        state.locationsList.filter((f) => f.farm.id === state.farms.id) :
        state.locationsList,
    addButton: state => state.addButton,
    locationDialog: state => state.locationDialog,
    importLocationsDialog: state => state.dialogImportLocations,
    farms: state => state.farms,
    headers: () => [
        {text: i18n.t('locations.table.name'), align: 'left', value: 'name'},
        {text: i18n.t('locations.table.farmName'), value: 'farm.name'},
        {text: i18n.t('locations.table.farmCode'), value: 'farm.code'},
        {text: i18n.t('locations.table.zoneCode'), value: 'zoneCode'},
        {text: i18n.t('locations.table.fieldCode'), value: 'fieldCode'},
        {text: i18n.t('locations.table.area'), value: 'area'},
        {text: i18n.t('locations.table.measurementUnitName'), value: 'measurementUnit.name'},
        {text: '', value: 'action', sortable: false, align: 'center px-0', width: 120},
    ],
}
