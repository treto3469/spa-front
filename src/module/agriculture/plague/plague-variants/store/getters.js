import i18n from '@/plugins/i18n';

export default {
    plagueDamageVariantsList: state => state.plagueDamageVariantsList,
    variantList: state => state.variantList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('plagueDamageVariants.table.crop'), align: 'left', sortable: false, value: 'crop.cropName'},
        {text: i18n.t('plagueDamageVariants.table.cropStage'), align: 'left', sortable: false, value: 'cropStage.name'},
        {text: i18n.t('plagueDamageVariants.table.mouthPiece'), align: 'left', sortable: false, value: 'mouthPiece'},
        {
            text: i18n.t('plagueDamageVariants.table.plagueStatus'),
            align: 'left', sortable: false, value: 'plagueStatus.name'
        },
        {
            text: i18n.t('plagueDamageVariants.table.plagueDamage'),
            align: 'left', sortable: false, value: 'plagueDamage.title'
        },
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ],
    mouthPiece: () => [
        {text: i18n.t('plagueDamageVariants.select.Stingter_Sucker'), value: 'Stingter_Sucker'},
        {text: i18n.t('plagueDamageVariants.select.Chewer'), value: 'Chewer'},
        {text: i18n.t('plagueDamageVariants.select.Licker'), value: 'Licker'},
        {text: i18n.t('plagueDamageVariants.select.Scratcher'), value: 'Scratcher'}
    ]
}
