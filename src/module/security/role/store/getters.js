import i18n from '@/plugins/i18n';

export default {
    roleList: state => state.roleList,
    authorityList: state => state.authorityList,
    roleListAuthority: state => state.roleListAuthority,
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('role.table.name'), sortable: true, align: 'left', value: 'name'},
            {text: i18n.t('role.table.mod'), sortable: true, align: 'left', value: 'modified'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    headersAuthority() {
        return [
            {text: i18n.t('role.table.name'), sortable: false, align: 'left', value: 'name'},
            {text: i18n.t('role.table.write'), sortable: false, align: 'left', value: 'write'},
            {text: i18n.t('role.table.read'), sortable: false, align: 'left', value: 'read'},
        ];
    }
}
