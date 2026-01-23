export default {
    soilList: [],
    showTable: false,
    editOrAdd: false,
    addButton: false,
    itemSelected: {
        id: '',
        name: '',
        comments: '',
        invoiceNumber: '',
        resultDateTime: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        soilAnalysisCriteriaList: []
    },
    defaultItem: {
        id: '',
        name: '',
        comments: '',
        invoiceNumber: '',
        resultDateTime: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        soilAnalysisCriteriaList: []
    },
    agricultureCriteria: {
        id: '',
        value: '',
        minimumPermissibleValue: '',
        maximumPermissibleValue: '',
        agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
    }
}
