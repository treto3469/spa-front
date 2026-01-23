export default {
    textureList: [],
    showTable: false,
    editOrAdd: false,
    addButton: false,
    itemSelected: {
        id: '',
        name: '',
        soilType: '',
        comments: '',
        resultDateTime: '',
        clayComposition: '',
        sandComposition: '',
        siltComposition: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        soilTextureCriteriaList: []
    },
    defaultItem: {
        id: '',
        name: '',
        soilType: '',
        comments: '',
        resultDateTime: '',
        clayComposition: '',
        sandComposition: '',
        siltComposition: '',
        collectionDateTime: '',
        laboratoryTestingDateTime: '',
        file: null,
        attachment: null,
        attachmentType: null,
        location: {},
        soilTextureCriteriaList: []
    },
    agricultureCriteria: {
        id: '',
        value: '',
        minimumPermissibleValue: '',
        maximumPermissibleValue: '',
        agricultureAnalysisCriteria: {id: '', name: '', criteriaTypeList: []}
    }
}
