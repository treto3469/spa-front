import i18n from '@/plugins/i18n';

export default {
    listPhenotypes: state => state.listPhenotypes,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('phenotypes.table.name'), sortable: true, align: 'left', value: 'name'},
        {text: i18n.t('phenotypes.table.group'), sortable: true, align: 'left', value: 'varietyList'},
        {text: i18n.t('phenotypes.table.mod'), sortable: true, align: 'left', value: 'modified'},
        {text: '', sortable: false, align: 'right', value: 'action', width: 100},
    ],
    headersCrops: () => [
        {text: i18n.t('phenotypes.fields.select'), value: 'variety.crop.cropName'},
        {text: i18n.t('phenotypes.fields.varietyList'), value: 'variety.name'},
        {text: i18n.t('phenotypes.fields.days'), value: 'days'},
        {text: i18n.t('phenotypes.fields.lastOrder'), value: 'lastOrder'},
        {align: 'right', sortable: false, value: 'action'}
    ]
}
