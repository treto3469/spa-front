import store from '@/store';
import i18n from '@/plugins/i18n';

export default {
    cropCycleList: state => state.cropCycleList.map((c) => ({
        ...c, locationList: c.locationList.map((m) => {
            return store.getters['locations/locationsList'].find((f) => f.id === m.id);
        })
    })),
    cropCycleLight: state => state.cropCycleLight,
    itemSelected: state => state.itemSelected,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('cropCycle.table.titleT'), align: 'left', value: 'title'},
        {text: i18n.t('cropCycle.table.cropName'), value: 'crop.cropName'},
        {text: i18n.t('cropCycle.table.cycleType'), value: 'cycleType'},
        {text: i18n.t('cropCycle.table.startDate'), value: 'startDate'},
        {text: i18n.t('cropCycle.table.endDate'), value: 'endDate'},
        {text: i18n.t('cropCycle.table.projectStatus'), value: 'projectStatus'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 100},
    ],
    locationVarietyHeaders: () => [
        {text: i18n.t('cropCycle.table.cropName'), value: 'variety.name'},
        {text: i18n.t('cropCycle.fields.locations'), value: 'location'},
        {text: i18n.t('cropCycle.table.area'), value: 'area'},
        {text: i18n.t('cropCycle.table.plantCount'), value: 'plantCount'},
        {text: i18n.t('cropCycle.table.rowNumber'), value: 'rowNumber'},
        {text: i18n.t('cropCycle.table.space'), value: 'space'},
        {text: i18n.t('cropCycle.table.color'), value: 'color', align: 'center'},
        {text: i18n.t('cropCycle.fields.plantingArea'), value: 'plantingArea', align: 'center'},
        {text: i18n.t('cropCycle.table.action'), value: 'action', sortable: false},
    ],
    cycleTypes: () => [
        {text: i18n.t('cropCycle.select.Yearly'), value: 'Yearly'},
        {text: i18n.t('cropCycle.select.Less_than_year'), value: 'Less_than_year'}
    ],
    projectStatus: () => [
        {text: i18n.t('cropCycle.select.Open'), value: 'Open'},
        {text: i18n.t('cropCycle.select.Execution'), value: 'Execution'},
        {text: i18n.t('cropCycle.select.Completed'), value: 'Completed'},
        {text: i18n.t('cropCycle.select.Canceled'), value: 'Canceled'},
    ]
}
