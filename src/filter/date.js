import moment from 'moment';
import Vue from 'vue';

Vue.filter('formatDate', function (value, format = 'DD/MM/YYYY HH:mm') {
    if (value) {
        if (typeof value === 'number') {
            if (value.toString().length === 10) {
                const timeStamp = value * 1000;
                return moment(timeStamp).format('HH:mm');
            } else {
                return moment(value).format(format);
            }
        } else if (typeof value === 'string') {
            return moment.utc(value).format(format);
        } else if (value instanceof Array) {
            if (value.length === 2) {
                const init = moment.utc(String(value[0]))
                const end = moment.utc(String(value[1]))
                if (init.diff(end, 'days') >= 0) {
                    return [end.format(format), init.format(format)].join(' ~ ');
                } else {
                    return [init.format(format), end.format(format)].join(' ~ ');
                }
            } else if (value.length === 1) {
                return moment.utc(String(value[0])).format(format);
            }
            return ''
        } else {
            return moment.utc(String(value)).format(format);
        }
    }
});

