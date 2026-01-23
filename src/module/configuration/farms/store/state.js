export default {
    farmList: [],
    editOrAdd: false,
    addButton: true,
    itemSelected: {
        id: '',
        name: '',
        description: '',
        code: '',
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
        description: '',
        code: '',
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
