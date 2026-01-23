export default {
    plantList: [],
    showTable: false,
    editOrAdd: false,
    addButton: false,
    itemSelected: {
        id: '',
        name: '',
        comments: '',
        resultDateTime: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        plantAnalysisCriteriaList: []
    },
    defaultItem: {
        id: '',
        name: '',
        comments: '',
        resultDateTime: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        plantAnalysisCriteriaList: []
    },
    agricultureCriteria: {
        id: '',
        value: '',
        minimumPermissibleValue: '',
        maximumPermissibleValue: '',
        agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
    }
}
