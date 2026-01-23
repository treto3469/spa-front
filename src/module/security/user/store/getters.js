import i18n from '@/plugins/i18n';

export default {
    userList: state => state.userList,
    addButton: state => state.addButton,
    emailRules() {
        const rules = [];
        const email = (v) => /.+@.+/.test(v) || i18n.t('user.rules.email');
        rules.push(email);
        return rules;
    },
    headers() {
        return [
            {text: i18n.t('user.table.firstName'), sortable: true, align: 'left', value: 'firstName'},
            {text: i18n.t('user.table.email'), sortable: true, align: 'left', value: 'email'},
            {text: i18n.t('user.table.mobileNo'), sortable: true, align: 'left', value: 'mobileNo'},
            {text: i18n.t('user.table.enabled'), sortable: true, align: 'left', value: 'enabled'},
            {text: i18n.t('user.table.mod'), sortable: true, align: 'left', value: 'modified'},
            {text: '', sortable: false, align: 'right', value: 'action', width: 100},
        ];
    },
    language() {
        return [
            {text: i18n.t('user.select.portuguese'), value: 'pt-br'},
            {text: i18n.t('user.select.english'), value: 'en-us'},
            {text: i18n.t('user.select.spanish'), value: 'es-es'},
        ];
    }
}
