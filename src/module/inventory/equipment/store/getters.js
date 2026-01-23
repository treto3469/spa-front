import i18n from '@/plugins/i18n';

export default {
    equipmentList: state => state.equipmentList,
    equipmentGroupList: state => state.equipmentGroupList,
    equipmentModelList: state => state.equipmentModelList,
    equipmentTypeList: state => state.equipmentTypeList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('equipment.table.name'), align: 'left', sortable: false, value: 'name'},
        {text: i18n.t('equipment.table.type'), align: 'left', sortable: false, value: 'type'},
        {text: i18n.t('equipment.table.group'), align: 'left', sortable: true, value: 'tab'},
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ],
    groupType: () => [
        {text: i18n.t('equipment.group.model'), value: 1},
        {text: i18n.t('equipment.group.type'), value: 2},
        {text: i18n.t('equipment.group.group'), value: 3},
    ]
}
