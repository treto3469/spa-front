import Vue from 'vue';

Vue.directive('toTop', {
    bind: function (el) {
        el.addEventListener('click', function (event) {
            scrollTo(0, 0);
        });
    },
    unbind: function (el) {
        el.removeEventListener('click', function () {
        });
    }
});
