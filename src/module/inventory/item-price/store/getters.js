import i18n from '@/plugins/i18n';

export default {
    itemPriceList: state => state.itemPriceList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('itemPrice.table.name'), sortable: true, align: 'left', value: 'item.name'},
            {
                text: i18n.t('itemPrice.table.currency'),
                sortable: true, align: 'left', value: 'currency.name', width: 100
            },
            {
                text: i18n.t('itemPrice.table.validFrom'),
                sortable: true, align: 'left', value: 'validFromDate', width: 150
            },
            {text: i18n.t('itemPrice.table.notes'), sortable: true, align: 'left', value: 'notes'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    selected() {
        return [
            {name: i18n.t('itemPrice.select.selling'), value: 'selling'},
            {name: i18n.t('itemPrice.select.buying'), value: 'buying'}
        ];
    }
}
