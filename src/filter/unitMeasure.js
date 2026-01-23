import Vue from 'vue';

Vue.filter('unitMeasure', function (value, format) {
    let resp = [];
    format.map(t => resp = [].concat(resp, value.filter(f => (f.measurementUnitGroup.code === t))));
    return resp;
});

