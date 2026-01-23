import * as types from './mutations-type'
import IntegrationService from '../../../services/IntegrationService';

export default {
    // OPERATIONS
    async fetchAllOperationGroup({commit}, params) {
        try {
            const {data} = await IntegrationService.operationGroup();
            commit(types.SET_ALL_OPERATION_GROUP, data);
        } catch (error) {

        }
    },
    async fetchAllOperationState({commit}, params) {
        try {
            const {data} = await IntegrationService.operationState();
            commit(types.SET_ALL_OPERATION_STATE, data);
        } catch (error) {

        }
    },
    async fetchAllOperationType({commit}, params) {
        try {
            const {data} = await IntegrationService.operationType();
            commit(types.SET_ALL_OPERATION_TYPE, data);
        } catch (error) {

        }
    },
    async fetchAllOperations({commit}, params) {
        try {
            const {data} = await IntegrationService.operations();
            commit(types.SET_ALL_OPERATIONS, data);
        } catch (error) {

        }
    },

    // EQUIPMENTS
    async fetchAllEquipmentGroup({commit}, params) {
        try {
            const {data} = await IntegrationService.equipmentGroup();
            commit(types.SET_ALL_EQUIPMENT_GROUP, data);
        } catch (error) {

        }
    },
    async fetchAllEquipmentDesc({commit}, params) {
        try {
            const {data} = await IntegrationService.equipmentDesc();
            commit(types.SET_ALL_EQUIPMENT_DESC, data);
        } catch (error) {

        }
    },
    async fetchAllEquipmentType({commit}, params) {
        try {
            const {data} = await IntegrationService.equipmentType();
            commit(types.SET_ALL_EQUIPMENT_TYPE, data);
        } catch (error) {

        }
    },
    async fetchAllEquipmentModel({commit}, params) {
        try {
            const {data} = await IntegrationService.equipmentModel();
            commit(types.SET_ALL_EQUIPMENT_MODEL, data);
        } catch (error) {

        }
    },
    async fetchAllEquipments({commit}, params) {
        try {
            const {data} = await IntegrationService.equipments();
            commit(types.SET_ALL_EQUIPMENTS, data);
        } catch (error) {

        }
    },
}
