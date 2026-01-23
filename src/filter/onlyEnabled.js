import Vue from 'vue';

Vue.filter('onlyEnabled', function (value) {
    const obj = value[0];
    if (obj) {
        if (obj.hasOwnProperty('itemEnabled')) {
            return value.filter(f => f.itemEnabled === true);
        } else {
            return value.filter(f => f.enabled === true);
        }
    }
});

