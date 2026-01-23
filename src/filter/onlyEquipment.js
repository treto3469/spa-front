import Vue from 'vue';

Vue.filter('onlyEquipment', function (value, type) {
    if (value) {
        const obj = value[0];
        if (obj) {
            if (type && type !== 'equipment') {
                return value.filter(f => f.isEquipment === false);
            }
            return value.filter(f => f.isEquipment === true);
        }
    }
});

