import i18n from '@/plugins/i18n';

export default {
    farmList: state => state.farmList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('farms.table.name'), align: 'left', value: 'name'},
        {text: i18n.t('farms.table.code'), value: 'code'},
        {text: i18n.t('farms.table.description'), value: 'description'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 250},
    ],
}
