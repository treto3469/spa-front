import i18n from '@/plugins/i18n';

export default {
    cropsActivityList: state => state.cropsActivityList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('cropsActivity.table.name'), align: 'left', value: 'name'},
        {text: i18n.t('cropsActivity.table.crop'), align: 'left', value: 'crop.cropName'},
        {text: i18n.t('cropsActivity.table.priority'), value: 'priority'},
        {text: i18n.t('cropsActivity.table.startDay'), value: 'startDay'},
        {text: i18n.t('cropsActivity.table.endDay'), value: 'endDay'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 100},
    ],
    taskPriority: () => [
        {text: i18n.t('cropsActivity.select.Low'), value: 'Low'},
        {text: i18n.t('cropsActivity.select.Medium'), value: 'Medium'},
        {text: i18n.t('cropsActivity.select.High'), value: 'High'},
        {text: i18n.t('cropsActivity.select.Urgent'), value: 'Urgent'}
    ]
}
