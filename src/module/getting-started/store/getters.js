import i18n from '@/plugins/i18n';

export default {
    units: state => state.units,
    dialog: state => state.dialog,
    stepper: state => state.stepper,
    userData: state => state.userData,
    locale: state => state.locale,
    loading: state => state.loading,
    sgpaConnected: state => state.sgpaConnected,
    globalConfig: state => state.globalConfig,
    itemSelected: state => state.itemSelected,
    language() {
        return [
            {text: i18n.t('gettingStarted.select.portuguese'), value: 'pt-br'},
            {text: i18n.t('gettingStarted.select.english'), value: 'en-us'},
            {text: i18n.t('gettingStarted.select.spanish'), value: 'es-es'},
        ];
    }
}
