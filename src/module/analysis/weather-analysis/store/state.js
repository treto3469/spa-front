export default {
    weatherList: [],
    aviableCriteria: [],
    editOrAdd: false,
    addButton: false,
    itemSelected: {
        id: '',
        name: '',
        analysisDate: '',
        comments: '',
        location: {},
        weatherParametersList: [{
            id: '',
            value: '',
            minimumPermissibleValue: '',
            maximumPermissibleValue: '',
            agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
        }]
    },
    defaultItem: {
        id: '',
        name: '',
        analysisDate: '',
        comments: '',
        location: {},
        weatherParametersList: [{
            id: '',
            value: '',
            minimumPermissibleValue: '',
            maximumPermissibleValue: '',
            agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
        }]
    },
    agricultureCriteria: {
        id: '',
        value: '',
        minimumPermissibleValue: '',
        maximumPermissibleValue: '',
        agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
    }
}
