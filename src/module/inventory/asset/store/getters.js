import i18n from '@/plugins/i18n';

export default {
    assetList: state => state.assetList,
    addButton: state => state.addButton,
    assetOwner() {
        return [
            {text: i18n.t('asset.select.Company'), value: 'Company'},
            {text: i18n.t('asset.select.Supplier'), value: 'Supplier'},
            {text: i18n.t('asset.select.Customer'), value: 'Customer'}
        ];
    },
    headers() {
        return [
            {text: i18n.t('asset.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('asset.table.assetOwner'), sortable: true, align: 'left', value: 'assetOwner'},
            {text: i18n.t('asset.table.code'), sortable: true, align: 'left', value: 'code'},
            {text: i18n.t('asset.table.purchaseDate'), sortable: true, align: 'left', value: 'purchaseDate'},
            {text: i18n.t('asset.table.serialNo'), sortable: true, align: 'left', value: 'serialNo'},
            {text: '', value: 'action', sortable: false, align: 'right', width: 100},
        ];
    },
    headersFull() {
        return [
            {text: i18n.t('asset.table.count'), sortable: true, align: 'left', value: 'count'},
            {text: i18n.t('asset.table.measurementUnit'), sortable: true, align: 'left', value: 'measurementUnit.name'},
            {text: i18n.t('asset.table.registrationDate'), sortable: true, align: 'left', value: 'registrationDate'},
            {text: i18n.t('asset.table.action'), sortable: false, align: 'center', value: 'action'},
        ];
    }
}
