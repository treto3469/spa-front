import {default as client} from './HttpService'

class IntegrationService {
    constructor() {
    }

    // OPERATIONS
    operationGroup() {
        return client.client.get('/api/integration/operation/operation_group');
    }

    operationState() {
        return client.client.get('/api/integration/operation/operation_state');
    }

    operationType() {
        return client.client.get('/api/integration/operation/operation_type');
    }

    operations() {
        return client.client.get('/api/integration/operation/operations');
    }

    // EQUIPMENT
    equipmentDesc() {
        return client.client.get('/api/integration/inventory/equipment_description');
    }

    equipmentGroup() {
        return client.client.get('/api/integration/inventory/equipment_group');
    }

    equipmentModel() {
        return client.client.get('/api/integration/inventory/equipment_model');
    }

    equipmentType() {
        return client.client.get('/api/integration/inventory/equipment_type');
    }

    equipments() {
        return client.client.get('/api/integration/inventory/equipments');
    }

}

export default new IntegrationService()
