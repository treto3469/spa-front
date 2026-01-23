import i18n from '@/plugins/i18n';

export default {
    diseaseCasualList: state => state.diseaseCasualList,
    casualList: state => state.casualList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('diseaseCasual.table.name'), align: 'left', sortable: false, value: 'name'},
        {text: i18n.t('diseaseCasual.table.modify'), align: 'left', sortable: false, value: 'modified'},
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ]
}
