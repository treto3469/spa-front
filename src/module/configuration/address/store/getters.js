import i18n from '@/plugins/i18n';

export default {
    addressList: state => state.addressList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('address.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('address.table.address1'), sortable: true, align: 'left', value: 'address1'},
            {text: i18n.t('address.table.mod'), sortable: true, align: 'left', value: 'modified'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    }
}
