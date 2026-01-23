import i18n from '@/plugins/i18n';

export default {
    itemGroupList: state => state.itemGroupList,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('itemGroup.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('itemGroup.table.isGroup'), sortable: true, align: 'center', value: 'isGroup', width: 130},
            {text: i18n.t('itemGroup.table.comments'), sortable: true, align: 'left', value: 'comments'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    }
}
