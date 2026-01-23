import * as types from './mutations-type'

export default {
    // OPERATIONS
    [types.SET_ALL_OPERATION_GROUP](state, value) {
        state.allOperationGroup = value
    },
    [types.SET_ALL_OPERATION_STATE](state, value) {
        state.allOperationState = value
    },
    [types.SET_ALL_OPERATION_TYPE](state, value) {
        state.allOperationType = value
    },
    [types.SET_ALL_OPERATIONS](state, value) {
        state.allOperations = value
    },

    // EQUIPMENTS
    [types.SET_ALL_EQUIPMENT_GROUP](state, value) {
        state.allEquipmentGroup = value
    },
    [types.SET_ALL_EQUIPMENT_DESC](state, value) {
        state.allEquipmentDesc = value
    },
    [types.SET_ALL_EQUIPMENT_TYPE](state, value) {
        state.allEquipmentType = value
    },
    [types.SET_ALL_EQUIPMENT_MODEL](state, value) {
        state.allEquipmentModel = value
    },
    [types.SET_ALL_EQUIPMENTS](state, value) {
        state.allEquipments = value
    },
}
