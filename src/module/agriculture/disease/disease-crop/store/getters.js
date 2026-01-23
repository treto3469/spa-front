import i18n from '@/plugins/i18n';

export default {
    diseaseCropList: state => state.diseaseCropList,
    headers() {
        return [
            {text: i18n.t('diseaseCrop.table.name'), align: 'left', value: 'name'},
            {text: i18n.t('diseaseCrop.table.priority'), value: 'priority'},
            {text: i18n.t('diseaseCrop.table.startDay'), value: 'startDay'},
            {text: i18n.t('diseaseCrop.table.endDay'), value: 'endDay'},
            {text: i18n.t('diseaseCrop.table.holidaysManagement'), value: 'holidaysManagement'},
            {text: i18n.t('diseaseCrop.table.action'), value: 'action', sortable: false}
        ];
    },
    taskPriority() {
        return [
            {text: i18n.t('diseaseCrop.select.Low'), value: 'Low'},
            {text: i18n.t('diseaseCrop.select.Medium'), value: 'Medium'},
            {text: i18n.t('diseaseCrop.select.High'), value: 'High'},
            {text: i18n.t('diseaseCrop.select.Urgent'), value: 'Urgent'}
        ];
    },
    holidaysManagement() {
        return [
            {text: i18n.t('diseaseCrop.select.Ignore_holidays'), value: 'Ignore_holidays'},
            {text: i18n.t('diseaseCrop.select.Previous_business_day'), value: 'Previous_business_day'},
            {text: i18n.t('diseaseCrop.select.Next_business_day'), value: 'Next_business_day'}
        ];
    },
    formTitle: state => state.addButton === true ?
        i18n.t('diseaseCrop.table.create') : i18n.t('diseaseCrop.table.edit')
}
