import i18n from '@/plugins/i18n';

export default {
    maintenanceList: state => state.maintenanceList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('maintenance.table.asset'), sortable: true, align: 'left', value: 'asset.name'},
            {text: i18n.t('maintenance.table.cropCycle'), sortable: true, align: 'left', value: 'cropCycle.title'},
            {text: i18n.t('maintenance.table.initDate'), sortable: true, align: 'left', value: 'initDate'},
            {text: i18n.t('maintenance.table.endDate'), sortable: true, align: 'left', value: 'endDate'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    }
}
