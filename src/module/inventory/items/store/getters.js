import i18n from '@/plugins/i18n';

export default {
    itemsList: state => state.itemsList,
    countryList: state => state.countryList,
    inventoryList: state => state.inventoryList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('items.table.name'), value: 'name', align: 'left', sortable: true},
            {text: i18n.t('items.table.items'), value: 'itemGroup.name', align: 'left', sortable: true},
            {text: i18n.t('items.table.itemEnabled'), value: 'itemEnabled', align: 'left', sortable: true},
            {text: i18n.t('items.table.isEquipment'), value: 'isEquipment', align: 'left', sortable: true},
            {text: i18n.t('items.table.isFixedAsset'), value: 'isFixedAsset', align: 'left', sortable: true},
            {text: '', value: 'action', align: 'right', sortable: false, width: 100},
        ]
    },
    materials() {
        return [
            {name: i18n.t('items.select.Purchase'), value: 'Purchase'},
            {name: i18n.t('items.select.Material_transfer'), value: 'Material_transfer'},
            {name: i18n.t('items.select.Material_issue'), value: 'Material_issue'},
            {name: i18n.t('items.select.Manufacture'), value: 'Manufacture'}
        ];
    }
}
