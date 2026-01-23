export default {
    stockMovementList: [],
    editOrAdd: false,
    addButton: true,
    itemSelected: {
        id: '',
        postingDate: '',
        purposeType: '',
        remarks: '',
        maintenance: null,
        projectTask: null,
        stockMovementDetailList: []
    },
    defaultItem: {
        id: '',
        postingDate: '',
        purposeType: '',
        remarks: '',
        maintenance: null,
        projectTask: null,
        stockMovementDetailList: []
    },
    detailMovement: {
        id: '',
        count: 0,
        selectAction: 0,
        valuationRate: 0,
        itemSerialList: [],
        item: null,
        stockMeasurementUnit: null,
        sourceWarehouse: null,
        targetWarehouse: null
    }
}
