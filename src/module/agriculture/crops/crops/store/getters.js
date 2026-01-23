import i18n from '@/plugins/i18n';

export default {
    cropsList: state => state.cropsList,
    addButton: state => state.addButton,
    itemSelected: state => state.itemSelected,
    headers: () => [
        {text: i18n.t('crops.table.cropName'), value: 'cropName'},
        {text: i18n.t('crops.table.scientificName'), value: 'scientificName'},
        {text: i18n.t('crops.table.cropType'), value: 'cropType'},
        {text: i18n.t('crops.fields.category'), value: 'category'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 240},
    ],
    cropTypes: () => [
        {text: i18n.t('crops.select.Annual'), value: 'Annual'},
        {text: i18n.t('crops.select.Biennial'), value: 'Biennial'},
        {text: i18n.t('crops.select.Perennial'), value: 'Perennial'}
    ],
    headersVariant: () => [
        {text: i18n.t('crops.table.cropName'), value: 'name'},
        {text: i18n.t('crops.table.space'), value: 'space'},
        {text: i18n.t('crops.table.color'), value: 'color', align: 'center'},
        {text: i18n.t('crops.table.resistant'), value: 'resistant', align: 'center'},
        {text: i18n.t('crops.fields.plantingArea'), value: 'plantingArea', align: 'center'},
        {text: '', value: 'action', sortable: false},
    ],
    headersPhenotypes: () => [
        {text: i18n.t('crops.fields.phenologicalState'), value: 'phenologicalState.name'},
        {text: i18n.t('phenotypes.fields.days'), value: 'days'},
        {align: 'right', sortable: false, value: 'action'}
    ]
}
