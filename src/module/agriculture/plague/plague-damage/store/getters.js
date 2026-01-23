import i18n from '@/plugins/i18n';

export default {
    plagueDamageList: state => state.plagueDamageList,
    damageList: state => state.damageList,
    addButton: state => state.addButton,
    headers: () => [
        {text: i18n.t('plagueDamage.table.title'), align: 'left', sortable: false, value: 'title'},
        {text: i18n.t('plagueDamage.table.damageLocation'), align: 'left', sortable: false, value: 'damageLocation'},
        {text: '', align: 'right', sortable: false, value: 'action', width: 100},
    ],
    select: () => [
        {text: i18n.t('plagueDamage.select.Roots'), value: 'Roots'},
        {text: i18n.t('plagueDamage.select.Buds'), value: 'Buds'},
        {text: i18n.t('plagueDamage.select.Stem'), value: 'Stem'},
        {text: i18n.t('plagueDamage.select.Leaves'), value: 'Leaves'},
        {text: i18n.t('plagueDamage.select.Flowers'), value: 'Flowers'},
        {text: i18n.t('plagueDamage.select.Fruits'), value: 'Fruits'},
        {text: i18n.t('plagueDamage.select.Pods'), value: 'Pods'},
        {text: i18n.t('plagueDamage.select.Petioles'), value: 'Petioles'},
        {text: i18n.t('plagueDamage.select.Peduncles'), value: 'Peduncles'},
        {text: i18n.t('plagueDamage.select.Seeds'), value: 'Seeds'},
        {text: i18n.t('plagueDamage.select.Branches'), value: 'Branches'},
        {text: i18n.t('plagueDamage.select.Spike'), value: 'Spike'},
        {text: i18n.t('plagueDamage.select.Cob'), value: 'Cob'},
        {text: i18n.t('plagueDamage.select.Grain'), value: 'Grain'}
    ]
}
