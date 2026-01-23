import i18n from '@/plugins/i18n';

export default {
    diseaseList: state => state.diseaseList,
    itemSelected: state => state.itemSelected,
    addButton: state => state.addButton,
    penetrationPathWayList: () => [
        {text: i18n.t('disease.select.Roots'), value: 'Roots'},
        {text: i18n.t('disease.select.Buds'), value: 'Buds'},
        {text: i18n.t('disease.select.Stomata'), value: 'Stomata'},
        {text: i18n.t('disease.select.Stem'), value: 'Stem'},
        {text: i18n.t('disease.select.Leaves'), value: 'Leaves'},
        {text: i18n.t('disease.select.Flowers'), value: 'Flowers'},
        {text: i18n.t('disease.select.Fruits'), value: 'Fruits'},
        {text: i18n.t('disease.select.Nectaries'), value: 'Nectaries'},
        {text: i18n.t('disease.select.Seeds'), value: 'Seeds'},
        {text: i18n.t('disease.select.Branches'), value: 'Branches'},
        {text: i18n.t('disease.select.Pods'), value: 'Pods'}
    ],
    disseminationPenetrationPathWayList: () => [
        {text: i18n.t('disease.select.Rain'), value: 'Rain'},
        {text: i18n.t('disease.select.Irrigation'), value: 'Irrigation'},
        {text: i18n.t('disease.select.Insects'), value: 'Insects'},
        {text: i18n.t('disease.select.Animals'), value: 'Animals'},
        {text: i18n.t('disease.select.Men'), value: 'Men'},
        {text: i18n.t('disease.select.Tools'), value: 'Tools'},
        {text: i18n.t('disease.select.Machinery'), value: 'Machinery'}
    ],
    disseminationPathwayList: () => [
        {text: i18n.t('disease.select.Rain'), value: 'Rain'},
        {text: i18n.t('disease.select.Irrigation'), value: 'Irrigation'},
        {text: i18n.t('disease.select.Dust'), value: 'Dust'},
        {text: i18n.t('disease.select.Wind'), value: 'Wind'},
        {text: i18n.t('disease.select.Insects'), value: 'Insects'},
        {text: i18n.t('disease.select.Animals'), value: 'Animals'},
        {text: i18n.t('disease.select.Men'), value: 'Men'},
        {text: i18n.t('disease.select.Stubble'), value: 'Stubble'},
        {text: i18n.t('disease.select.Seed'), value: 'Seed'},
        {text: i18n.t('disease.select.Machinery'), value: 'Machinery'},
        {text: i18n.t('disease.select.Snow'), value: 'Snow'},
        {text: i18n.t('disease.select.Soil'), value: 'Soil'},
        {text: i18n.t('disease.select.Underground_Water'), value: 'Underground_Water'},
        {text: i18n.t('disease.select.Dew_Man'), value: 'Dew_Man'},
        {text: i18n.t('disease.select.Dew_Insects'), value: 'Dew_Insects'},
        {text: i18n.t('disease.select.Dew_Animals'), value: 'Dew_Animals'},
        {text: i18n.t('disease.select.Dew_Machinery'), value: 'Dew_Machinery'}
    ],
    diseaseType: () => [
        {text: i18n.t('disease.select.Carencial'), value: 'Carencial'},
        {text: i18n.t('disease.select.Systemic_Bacterial'), value: 'Systemic_Bacterial'},
        {text: i18n.t('disease.select.Systemic_Viral'), value: 'Systemic_Viral'},
        {text: i18n.t('disease.select.Systemic_Rickettsial'), value: 'Systemic_Rickettsial'},
        {text: i18n.t('disease.select.Systemic_Mycoplasmal'), value: 'Systemic_Mycoplasmal'},
        {text: i18n.t('disease.select.Systemic_Fungic'), value: 'Systemic_Fungic'},
        {text: i18n.t('disease.select.Parasitic'), value: 'Parasitic'},
        {text: i18n.t('disease.select.Superficial_Bacterial'), value: 'Superficial_Bacterial'},
        {text: i18n.t('disease.select.Superficial_Fungic'), value: 'Superficial_Fungic'},
        {text: i18n.t('disease.select.Abiotic'), value: 'Abiotic'}
    ],
    headers: () => [
        {text: i18n.t('disease.table.name'), sortable: true, align: 'left', value: 'name'},
        {text: i18n.t('disease.table.fieldDistribution'), sortable: true, align: 'left', value: 'fieldDistribution'},
        {text: i18n.t('disease.table.causes'), sortable: true, align: 'left', value: 'causes'},
        {text: i18n.t('disease.table.cycle'), sortable: true, align: 'left', value: 'cycle'},
        {text: '', sortable: false, align: 'right', value: 'action', width: 200},
    ]
}
