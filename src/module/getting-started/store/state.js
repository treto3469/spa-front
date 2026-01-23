export default {
    stepper: 0,
    dialog: false,
    userData: {},
    globalConfig: {},
    units: [],
    locale: '',
    loading: false,
    sgpaConnected: false,
    itemSelected: {
        step1: {
            language: ''
        },
        step2: {
            sgpaConnected: true,
            createCompanyDTO: {
                name: '',
                country: '',
                currency: {}
            },
            createUser: {
                username: '',
                password: '',
                email: '',
                firstName: '',
                lastName: '',
                middleName: '',
                birthDate: '',
                phone: '',
                description: '',
                enabled: true,
                isSgpaUser: false,
                language: '',
                mobileNo: '',
                roles: [],
            }
        },
        step3: {
            defaultUnitCode: {
                name: 'default',
                unitCode: '0',
                latitude: '',
                longitude: ''
            },
            geoJsonUnit: '',
            password: '',
            file: null,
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
            },
            unitList: []
        }
    }
}
