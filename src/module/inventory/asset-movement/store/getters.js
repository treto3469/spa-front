import i18n from '@/plugins/i18n';

export default {
    assetMovementList: state => state.assetMovementList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('assetMovement.table.postingDate'), sortable: true, align: 'left', value: 'postingDate'},
            {text: i18n.t('assetMovement.table.projectTask'), sortable: true, align: 'left', value: 'projectTask'},
            {text: i18n.t('assetMovement.table.mod'), sortable: true, align: 'left', value: 'modified'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    headersDetails() {
        return [
            {text: i18n.t('asset.table.name'), align: 'left', sortable: false, value: 'asset.name'},
            {text: i18n.t('asset.table.serialNo'), align: 'left', sortable: false, value: 'asset.serialNo'},
            {text: i18n.t('asset.table.assetOwner'), align: 'left', sortable: false, value: 'asset.assetOwner'},
            {text: '', sortable: false, align: 'center', value: 'action', width: 40},
        ];
    }
}
