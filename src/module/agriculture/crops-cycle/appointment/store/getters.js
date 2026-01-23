import i18n from '@/plugins/i18n';
import store from '@/store';

export default {
    title: state => state.title,
    projectTask: state => state.projectTask,
    appointmentList: state => state.appointmentList.map((c) => ({
        ...c, locationList: c.locationList.map((m) => {
            return {
                ...m,
                location: store.getters['locations/locationsList']
                    .find((f) => f.id === m.location.id)
            };
        })
    })),
    appointmentListDialog: state => state.appointmentListDialog,
    projectTaskEquipmentRequired: state => state.projectTaskEquipmentRequired,
    projectTaskMaterialRequired: state => state.projectTaskMaterialRequired,
    projectTaskMaterialProduced: state => state.projectTaskMaterialProduced,
    addButton: state => state.addButton,
    addButtonMaterial: state => state.addButtonMaterial,
    materialList: state => state.materialList,
    itemBill: state => state.itemBill,
    itemDiff: state => state.itemDiff,
    headers: () => [
        {text: i18n.t('appointment.table.area'), align: 'left', value: 'area'},
        {text: i18n.t('appointment.table.duration'), value: 'duration'},
        {text: i18n.t('appointment.table.startDate'), value: 'startDate'},
        {text: i18n.t('appointment.table.endDate'), value: 'endDate'},
        {text: i18n.t('appointment.table.workerCount'), value: 'workerCount'},
        {text: i18n.t('appointment.table.workerCost'), value: 'workerCost'},
        {text: '', value: 'action', width: 100, align: 'right', sortable: false},
    ],
    headersMaterial: () => [
        {text: i18n.t('appointment.table.item'), align: 'left', value: 'material'},
        {text: i18n.t('appointment.table.rate'), value: 'rate'},
        {text: i18n.t('appointment.table.quantity'), value: 'quantity'},
        {text: i18n.t('appointment.table.amount'), value: 'amount'},
        {text: '', value: 'action', width: 100, align: 'right', sortable: false},
    ]

}
