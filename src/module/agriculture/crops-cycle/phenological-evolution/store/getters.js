import i18n from '@/plugins/i18n';
import store from '@/store';

export default {
    phenologicalEvolutionList: state => state.phenologicalEvolutionList.map((c) => ({
        ...c, location: store.getters['locations/locationsList'].find((f) => f.id === c.location.id)
    })),
    addButton: state => state.addButton,
    headers() {
        return [
            {text: i18n.t('phenologicalEvolution.table.cropCycle'), value: 'cropCycle.title', groupable: false},
            {text: i18n.t('phenologicalEvolution.table.varietyList'), value: 'state.variety.name'},
            {text: i18n.t('phenologicalEvolution.table.state'), value: 'state.phenologicalState.name'},
            {text: i18n.t('phenologicalEvolution.table.location'), value: 'location.name'},
            {text: i18n.t('phenologicalEvolution.table.changeDate'), value: 'changeDate'},
            {text: '', value: 'action', sortable: false, align: 'right', width: 100, groupable: false},
        ]
    }
}
