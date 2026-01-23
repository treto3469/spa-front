import { __assign } from "tslib";
import Vue from 'vue';
import VueI18n from 'vue-i18n';
Vue.use(VueI18n);
function loadLocaleMessages() {
    var locales = require.context('@/locales', true, /[A-Za-z0-9-_,\s]+\.json$/i);
    var messages = {};
    locales.keys().forEach(function (key) {
        var matched = key.match(/([A-Za-z0-9-_]+)/i);
        if (matched && matched.length > 1) {
            var locale = matched[1];
            messages[locale] = __assign(__assign({}, messages[locale]), locales(key));
        }
    });
    return messages;
}
var i18n = new VueI18n({
    locale: process.env.VUE_APP_I18N_LOCALE || 'en-us',
    fallbackLocale: process.env.VUE_APP_I18N_FALLBACK_LOCALE || 'en-us',
    silentTranslationWarn: true,
    messages: loadLocaleMessages()
});
export default i18n;
//# sourceMappingURL=i18n.js.map