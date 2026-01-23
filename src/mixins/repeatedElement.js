import {mapActions} from 'vuex';

export default {
    methods: {
        ...mapActions({
            showNotify: 'general/showNotify'
        }),
        repeatedElement(i, l, p, s, f = true) {
            let r = false;
            p.map((e) => {
                let f = null;
                if (i.hasOwnProperty('idT')) {
                    f = l.find((f) => (f[e] === i[e] && i.idT !== f.idT));
                } else if (i.id === '' || i.id === undefined) {
                    f = l.find((f) => f[e] === i[e]);
                } else {
                    f = l.find((f) => (f[e] === i[e] && i.id !== f.id));
                }
                if (f) {
                    r = true;
                }
            });
            if (f) {
                r ?
                    p.length === 1 ?
                        this.showNotify({
                            text: this.$t('general.rules.repetedOne',
                                {attrib: this.$t(s + '.fields.' + p[0]), val: i[p[0]]}), type: 'error'
                        }) :
                        this.showNotify({
                            text: this.$t('general.rules.repetedTwo',
                                {
                                    attrib: this.$t(s + '.fields.' + p[0]), val: i[p[0]],
                                    attrib1: this.$t(s + '.fields.' + p[1]), val1: i[p[1]]
                                }), type: 'error'
                        }) : '';
            }
            return r;
        },
        find(i, p, f) {
            if (p.parent) {
                if (p.id === i.id) {
                    return true;
                } else {
                    f = this.find(i, p.parent, f);
                }
            } else {
                if (p.id === i.id) {
                    return true;
                } else {
                    f = false;
                }
            }
            return f;
        }
    }
}
