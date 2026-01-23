export default {
    loading: false,
    expand: localStorage.getItem('expand') === 'true',
    showChangePassword: false,
    layout: 'Default',
    globalConfig: {
        language: 'pt-br',
        farmSelected: {},
        defaultCurrency: {},
        sgpaConnected: true,
        step: -1
    },
    money: {},
    snackBar: {
        type: 'success',
        text: '',
        model: false
    }
}
