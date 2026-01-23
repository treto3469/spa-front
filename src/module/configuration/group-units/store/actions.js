import * as types from './mutations-type'
import N_GroupUnitsService from '../../../../services/N_GroupUnitsService';

export default {
    async fetchAllGroupUnits({commit}) {
        try {
            const {data} = await N_GroupUnitsService.units();
            commit(types.SET_ALL_GROUPUNITS, data);
        } catch (error) {

        }
    },
}
