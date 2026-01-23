import i18n from '@/plugins/i18n';

export default {
    soilList: state => state.soilList,
    addButton: state => state.addButton,
    showTable: state => state.showTable,
    headers() {
        return [
            {text: i18n.t('soilAnalysis.table.name'), value: 'name', align: 'left', sortable: true},
            {text: i18n.t('soilAnalysis.table.comments'), value: 'comments', align: 'left', sortable: true},
            {
                text: i18n.t('soilAnalysis.table.resultDateTime'),
                value: 'resultDateTime', align: 'left', sortable: true
            },
            {text: '', value: 'action', align: 'right', sortable: false, width: 80},
        ]
    },
    headersCriteria() {
        return [
            {
                text: i18n.t('soilAnalysis.table.name'), align: 'left',
                sortable: true, value: 'agricultureAnalysisCriteria.name', width: 70
            },
            {text: i18n.t('soilAnalysis.table.value'), align: 'left', sortable: true, value: 'value', width: 70},
            {
                text: i18n.t('soilAnalysis.table.min'),
                align: 'left',
                sortable: false,
                value: 'minimumPermissibleValue',
                width: 70
            },
            {
                text: i18n.t('soilAnalysis.table.max'),
                align: 'left',
                sortable: false,
                value: 'maximumPermissibleValue',
                width: 70
            },
            {text: '', align: 'left', sortable: false, value: 'action', width: 75},
        ];
    }
}
