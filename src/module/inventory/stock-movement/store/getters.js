import i18n from '@/plugins/i18n';

export default {
    stockMovementList: state => state.stockMovementList,
    addButton: state => state.addButton,
    purposeType() {
        return [
            {text: i18n.t('stockMovement.select.Material_issue'), value: 'Material_issue'},
            {text: i18n.t('stockMovement.select.Material_receipt'), value: 'Material_receipt'},
            {text: i18n.t('stockMovement.select.Material_transfer'), value: 'Material_transfer'},
            {text: i18n.t('stockMovement.select.Manufacture'), value: 'Manufacture'}
        ];
    },
    movement() {
        return [
            {text: i18n.t('stockMovement.select.in'), value: 0},
            {text: i18n.t('stockMovement.select.out'), value: 1},
            {text: i18n.t('stockMovement.select.transfer'), value: 2},
        ];
    },
    headers() {
        return [
            {text: i18n.t('stockMovement.table.postingDate'), sortable: true, align: 'left', value: 'postingDate'},
            {text: i18n.t('stockMovement.table.purposeType'), sortable: true, align: 'left', value: 'purposeType'},
            {text: i18n.t('stockMovement.table.remarks'), sortable: true, align: 'left', value: 'remarks'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    headersInventory() {
        return [
            {text: i18n.t('stockMovement.table.item'), sortable: true, align: 'left', value: 'item.name'},
            {text: i18n.t('stockMovement.table.currentCount'), sortable: true, align: 'left', value: 'currentCount'},
            {
                text: i18n.t('stockMovement.table.stockMeasurementUnit'),
                sortable: true,
                align: 'left',
                value: 'stockMeasurementUnit.name'
            },
            {text: i18n.t('stockMovement.table.valuationRate'), sortable: true, align: 'left', value: 'valuationRate'},
            {text: i18n.t('stockMovement.table.stockValue'), sortable: true, align: 'left', value: 'stockValue'},
            {text: i18n.t('stockMovement.table.warehouse'), sortable: true, align: 'left', value: 'warehouse.name'},
        ];
    },
    headersDetails() {
        return [
            {text: i18n.t('stockMovement.table.count'), sortable: true, align: 'left', value: 'count'},
            {text: i18n.t('stockMovement.table.item'), sortable: true, align: 'left', value: 'item.name'},
            {
                text: i18n.t('stockMovement.table.sourceWarehouse'),
                sortable: true,
                align: 'left',
                value: 'sourceWarehouse.name'
            },
            {
                text: i18n.t('stockMovement.table.targetWarehouse'),
                sortable: true,
                align: 'left',
                value: 'targetWarehouse.name'
            },
            {text: i18n.t('stockMovement.table.action'), sortable: false, align: 'center', value: 'action'},
        ];
    },
    headersSerial() {
        return [
            {text: i18n.t('stockMovement.table.barCode'), sortable: true, align: 'left', value: 'barCode'},
            {text: i18n.t('stockMovement.table.serialNo'), sortable: true, align: 'left', value: 'serialNo'},
            {text: i18n.t('stockMovement.table.batch'), sortable: true, align: 'left', value: 'batch'},
            {text: i18n.t('stockMovement.table.action'), sortable: false, align: 'center', value: 'action'},
        ];
    }
}
