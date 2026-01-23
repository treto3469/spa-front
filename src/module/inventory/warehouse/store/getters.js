import i18n from '@/plugins/i18n';

export default {
    listWarehouse: state => state.listWarehouse,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('warehouse.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('warehouse.table.address'), sortable: true, align: 'left', value: 'address.address1'},
            {text: i18n.t('warehouse.table.parent'), sortable: true, align: 'left', value: 'parent.name'},
            {text: i18n.t('warehouse.table.group'), sortable: true, align: 'left', value: 'isGroup'},
            {text: '', value: 'action', sortable: false, align: 'right', width: 100},
        ];
    }
}
