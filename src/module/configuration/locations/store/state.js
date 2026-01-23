export default {
    locationsList: [],
    farms: null,
    editOrAdd: false,
    locationDialog: false,
    addButton: true,
    dialogImportLocations: false,
    itemSelected: {
        id: '',
        name: '',
        fieldCode: '',
        zoneCode: '',
        area: 0,
        farm: null,
        location: null,
        measurementUnit: null,
        upload: {
            file: null,
            geoJsonUnit: null,
            latitude: 0,
            longitude: 0
        },
        mapping: {
            nomeFazenda: '',
            cdFazenda: '',
            areaTotal: '',
            cdTalhao: '',
            cdZona: '',
            descTalhao: '',
            careaTotal: '-',
            ccdTalhao: '-',
            ccdZona: '-',
            cdescTalhao: '-',
        }
    },
    defaultItem: {
        id: '',
        name: '',
        fieldCode: '',
        zoneCode: '',
        area: 0,
        farm: null,
        location: null,
        measurementUnit: null,
        upload: {
            file: null,
            geoJsonUnit: null,
            latitude: 0,
            longitude: 0
        },
        mapping: {
            nomeFazenda: '',
            cdFazenda: '',
            areaTotal: '',
            cdTalhao: '',
            cdZona: '',
            descTalhao: '',
            careaTotal: '-',
            ccdTalhao: '-',
            ccdZona: '-',
            cdescTalhao: '-',
        }
    }
}
