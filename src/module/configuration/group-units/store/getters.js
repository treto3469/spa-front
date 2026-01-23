import i18n from '@/plugins/i18n';

export default {
    allGroupUnits: state => state.allGroupUnits,
    headers: () => [
        {text: i18n.t('groupUnits.table.name'), align: 'left', value: 'name'},
        {text: i18n.t('groupUnits.table.action'), value: 'action', sortable: false},
    ],
}
