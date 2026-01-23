import i18n from '@/plugins/i18n';

export default {
    fieldTaskList: state => state.fieldTaskList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('fieldTask.table.name'), value: 'name'},
        {text: i18n.t('fieldTask.table.mod'), value: 'modified'},
        {text: '', value: 'action', sortable: false, align: 'right', width: 100},
    ],
}
