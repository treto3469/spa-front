import i18n from '@/plugins/i18n';

export default {
    plagueStatusList: state => state.plagueStatusList,
    statusList: state => state.statusList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('plagueStatus.table.name'), align: 'left', sortable: false, value: 'name'},
        {text: i18n.t('plagueStatus.table.insectStatus'), align: 'left', sortable: false, value: 'insectStatus'},
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ],
    select: () => [
        {text: i18n.t('plagueStatus.select.Egg'), value: 'Egg'},
        {text: i18n.t('plagueStatus.select.Larvae'), value: 'Larvae'},
        {text: i18n.t('plagueStatus.select.Nymph'), value: 'Nymph'},
        {text: i18n.t('plagueStatus.select.Pupa'), value: 'Pupa'},
        {text: i18n.t('plagueStatus.select.Colony'), value: 'Colony'},
        {text: i18n.t('plagueStatus.select.Adult'), value: 'Adult'},
        {text: i18n.t('plagueStatus.select.Naiad'), value: 'Naiad'}
    ]
}
