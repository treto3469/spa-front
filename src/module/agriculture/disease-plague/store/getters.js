import i18n from '@/plugins/i18n';

export default {
    diseasePlagueList: state => state.diseasePlagueList,
    diseaseList: state => state.diseaseList,
    plagueList: state => state.plagueList,
    selectView: () => ([
        {text: i18n.t('plague.table.title'), value: 'plague'},
        {text: i18n.t('disease.table.title'), value: 'disease'},
    ])
}

