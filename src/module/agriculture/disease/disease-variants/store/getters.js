import i18n from '@/plugins/i18n';

export default {
    diseaseDamageVariantsList: state => state.diseaseDamageVariantsList,
    addButton: state => state.addButton,
    variantList: state => state.variantList,
    headers: () => [
        {
            text: i18n.t('diseaseDamageVariants.table.crop'),
            align: 'left', sortable: false, value: 'crop.cropName'
        },
        {
            text: i18n.t('diseaseDamageVariants.table.cropStage'),
            align: 'left', sortable: false, value: 'cropStage.name'
        },
        {
            text: i18n.t('diseaseDamageVariants.table.damageLocation'),
            align: 'left', sortable: false, value: 'damageLocation'
        },
        {
            text: i18n.t('diseaseDamageVariants.table.causalAgent'),
            align: 'left', sortable: false, value: 'causalAgent.name'
        },
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ],
    damageLocation: () => [
        {text: i18n.t('diseaseDamageVariants.select.Roots'), value: 'Roots'},
        {text: i18n.t('diseaseDamageVariants.select.Buds'), value: 'Buds'},
        {text: i18n.t('diseaseDamageVariants.select.Stem'), value: 'Stem'},
        {text: i18n.t('diseaseDamageVariants.select.Leaves'), value: 'Leaves'},
        {text: i18n.t('diseaseDamageVariants.select.Flowers'), value: 'Flowers'},
        {text: i18n.t('diseaseDamageVariants.select.Fruits'), value: 'Fruits'},
        {text: i18n.t('diseaseDamageVariants.select.Pods'), value: 'Pods'},
        {text: i18n.t('diseaseDamageVariants.select.Petioles'), value: 'Petioles'},
        {text: i18n.t('diseaseDamageVariants.select.Peduncles'), value: 'Peduncles'},
        {text: i18n.t('diseaseDamageVariants.select.Seeds'), value: 'Seeds'},
        {text: i18n.t('diseaseDamageVariants.select.Branches'), value: 'Branches'},
        {text: i18n.t('diseaseDamageVariants.select.Spike'), value: 'Spike'},
        {text: i18n.t('diseaseDamageVariants.select.Cob'), value: 'Cob'},
        {text: i18n.t('diseaseDamageVariants.select.Grain'), value: 'Grain'}
    ]
}
