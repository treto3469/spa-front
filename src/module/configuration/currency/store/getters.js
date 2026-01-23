import i18n from '@/plugins/i18n';

export default {
    currencyList: state => state.currencyList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('currency.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('currency.table.description'), sortable: true, align: 'left', value: 'description'},
            {text: i18n.t('currency.table.fractionName'), sortable: true, align: 'left', value: 'fractionName'},
            {text: i18n.t('currency.table.symbol'), sortable: false, align: 'left', value: 'symbol'},
            {text: i18n.t('currency.table.enabled'), sortable: true, align: 'left', value: 'enabled'},
            {text: '', sortable: false, align: 'end', value: 'action', width: 320},
        ];
    }
}
