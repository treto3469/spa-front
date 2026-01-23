import i18n from '@/plugins/i18n';

export default {
    title: state => state.title,
    project: state => state.project,
    projectsBillList: state => state.projectsBillList,
    projectTaskEquipmentRequired: state => state.projectTaskEquipmentRequired,
    projectTaskMaterialRequired: state => state.projectTaskMaterialRequired,
    projectTaskMaterialProduced: state => state.projectTaskMaterialProduced,
    addButton: state => state.addButton,
    materialList: state => state.materialList,
    headers: state => [
        {
            text: i18n.t('projectsBill.table.item'),
            align: 'left',
            value: state.tabs === 1 ? 'asset.name' : 'item.name'
        },
        {text: i18n.t('projectsBill.table.planRate'), value: 'planRate'},
        {text: i18n.t('projectsBill.table.planQuantity'), value: 'planQuantity'},
        {text: i18n.t('projectsBill.table.planAmount'), value: 'planAmount'},
        {text: '', value: 'action', width: 100, align: 'right', sortable: false},
    ]
}
