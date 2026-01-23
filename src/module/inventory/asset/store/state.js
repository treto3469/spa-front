export default {
    assetList: [],
    editOrAdd: false,
    addButton: true,
    itemSelected: {
        id: '',
        name: '',
        code: '',
        assetOwner: '',
        purchaseDate: '',
        serialNo: '',
        fuelConsumptionList: [],
        item: {
            isEquipment: false
        },
        address: null
    },
    defaultItem: {
        id: '',
        name: '',
        code: '',
        assetOwner: '',
        purchaseDate: '',
        serialNo: '',
        fuelConsumptionList: [],
        item: {
            isEquipment: false
        },
        address: null
    },
    fuelConsumption: {
        count: '',
        registrationDate: '',
        measurementUnit: '',
        idT: Math.random()
    }
}
