import i18n from '@/plugins/i18n';

export default {
    plantList: state => state.plantList,
    addButton: state => state.addButton,
    showTable: state => state.showTable,
    headers() {
        return [
            {text: i18n.t('plantAnalysis.table.name'), value: 'name', align: 'left', sortable: true},
            {text: i18n.t('plantAnalysis.table.comments'), value: 'comments', align: 'left', sortable: true},
            {
                text: i18n.t('plantAnalysis.table.resultDateTime'),
                value: 'resultDateTime', align: 'left', sortable: true
            },
            {text: '', value: 'action', align: 'right', sortable: false, width: 80},
        ]
    },
    headersCriteria() {
        return [
            {
                text: i18n.t('plantAnalysis.table.name'), align: 'left',
                sortable: true, value: 'agricultureAnalysisCriteria.name', width: 70
            },
            {text: i18n.t('plantAnalysis.table.value'), align: 'left', sortable: true, value: 'value', width: 70},
            {
                text: i18n.t('plantAnalysis.table.min'),
                align: 'left', sortable: false, value: 'minimumPermissibleValue', width: 70
            },
            {
                text: i18n.t('plantAnalysis.table.max'),
                align: 'left', sortable: false, value: 'maximumPermissibleValue', width: 70
            },
            {text: '', align: 'right', sortable: false, value: 'action', width: 75},
        ];
    }
}
