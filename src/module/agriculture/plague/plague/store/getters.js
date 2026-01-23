import i18n from '@/plugins/i18n';

export default {
    plagueList: state => state.plagueList,
    itemSelected: state => state.itemSelected,
    addButton: (state) => state.addButton,
    headers: () => [
        {text: i18n.t('plague.table.name'), sortable: true, align: 'left', value: 'name'},
        {text: i18n.t('plague.table.scientificName'), sortable: true, align: 'left', value: 'scientificName'},
        {text: i18n.t('plague.table.commonName'), sortable: true, align: 'left', value: 'commonName'},
        {text: '', sortable: false, align: 'right', value: 'action', width: 390},
    ]
}
