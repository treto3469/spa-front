import i18n from '@/plugins/i18n';

export default {
    textureList: state => state.textureList,
    addButton: state => state.addButton,
    showTable: state => state.showTable,
    headers() {
        return [
            {text: i18n.t('soilTexture.table.name'), value: 'name', align: 'left', sortable: true},
            {text: i18n.t('soilTexture.table.comments'), value: 'comments', align: 'left', sortable: true},
            {
                text: i18n.t('soilTexture.table.resultDateTime'),
                value: 'resultDateTime', align: 'left', sortable: true
            },
            {text: '', value: 'action', align: 'end', sortable: false, width: 80},
        ]
    },
    items() {
        return [
            {name: i18n.t('soilTexture.select.sand'), value: 'Sand'},
            {name: i18n.t('soilTexture.select.loamy_sand'), value: 'Loamy_sand'},
            {name: i18n.t('soilTexture.select.sandy_loam'), value: 'Sandy_loam'},
            {name: i18n.t('soilTexture.select.loam'), value: 'Loam'},
            {name: i18n.t('soilTexture.select.silt_loam'), value: 'Silt_loam'},
            {name: i18n.t('soilTexture.select.sandy_clay_loam'), value: 'Sandy_clay_loam'},
            {name: i18n.t('soilTexture.select.clay_loam'), value: 'Clay_loam'},
            {name: i18n.t('soilTexture.select.silty_clay_loam'), value: 'Silty_clay_loam'},
            {name: i18n.t('soilTexture.select.sandy_clay'), value: 'Sandy_clay'},
            {name: i18n.t('soilTexture.select.silty_clay'), value: 'Silty_clay'},
            {name: i18n.t('soilTexture.select.clay'), value: 'Clay'}
        ];
    },
    headersCriteria() {
        return [
            {
                text: i18n.t('soilTexture.table.name'), align: 'left',
                sortable: true, value: 'agricultureAnalysisCriteria.name', width: 70
            },
            {text: i18n.t('soilTexture.table.value'), align: 'left', sortable: true, value: 'value', width: 70},
            {
                text: i18n.t('soilTexture.table.min'),
                align: 'left',
                sortable: false,
                value: 'minimumPermissibleValue',
                width: 70
            },
            {
                text: i18n.t('soilTexture.table.max'),
                align: 'left',
                sortable: false,
                value: 'maximumPermissibleValue',
                width: 70
            },
            {text: '', align: 'left', sortable: false, value: 'action', width: 75},
        ];
    }
}
