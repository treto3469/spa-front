import Vue from 'vue';
import Vuex from 'vuex';
// import Modules
import login from '../module/auth/store';
import gettingStarted from '../module/getting-started/store';
//Analysis
import soilAnalysis from '../module/analysis/soil-analysis/store';
import soilTexture from '../module/analysis/soil-texture/store';
import waterAnalysis from '../module/analysis/water-analysis/store';
import plantAnalysis from '../module/analysis/plant-analysis/store';
import weatherAnalysis from '../module/analysis/weather-analysis/store';
//Inventory
import warehouse from '../module/inventory/warehouse/store';
import itemGroup from '../module/inventory/item-group/store';
import itemPrice from '../module/inventory/item-price/store';
import items from '../module/inventory/items/store';
import equipment from '../module/inventory/equipment/store';
import maintenance from '../module/inventory/maintenance/store';
import asset from '../module/inventory/asset/store';
import assetMovement from '../module/inventory/asset-movement/store';
import stockMovement from '../module/inventory/stock-movement/store';
//Disease
import plague from '../module/agriculture/plague/plague/store';
import plagueStatus from '../module/agriculture/plague/plague-status/store';
import plagueDamage from '../module/agriculture/plague/plague-damage/store';
import plagueDamageVariants from '../module/agriculture/plague/plague-variants/store';
import diseasePlague from '../module/agriculture/disease-plague/store';
import diseaseCasual from '../module/agriculture/disease/disease-casual/store';
import disease from '../module/agriculture/disease/disease/store';
import diseaseDamageVariants from '../module/agriculture/disease/disease-variants/store';
import diseaseCrop from '../module/agriculture/disease/disease-crop/store';
//Security
import role from '../module/security/role/store';
import user from '../module/security/user/store';
//Configuration
import address from '../module/configuration/address/store';
import currency from '../module/configuration/currency/store';
import agricultureCriteria from '../module/configuration/agriculture-criteria/store';
import locations from '../module/configuration/locations/store';
import units from '../module/configuration/units/store';
import farms from '../module/configuration/farms/store';
import phenotypes from '../module/configuration/phenotypes/store';
import fieldTask from '../module/configuration/field-task/store';
import groupunits from '../module/configuration/group-units/store';
//Agriculture
import crops from '../module/agriculture/crops/crops/store';
import cropsActivity from '../module/agriculture/crops/crops-activity/store';
import cropCycle from '../module/agriculture/crops-cycle/crop-cycle/store';
import projectsTask from '../module/agriculture/crops-cycle/project-task/store';
import projectsBill from '../module/agriculture/crops-cycle/plan-bill-material/store';
import appointment from '../module/agriculture/crops-cycle/appointment/store';
import phenologicalEvolution from '../module/agriculture/crops-cycle/phenological-evolution/store';
//Store
import general from './modules/general';
import integration from './modules/integration';
//Report
import bi from '../module/bi/store';
import reportDashBoard from '../module/report/store';

Vue.use(Vuex);

const store = new Vuex.Store({
    modules: {
        namespaced: true,
        login,
        gettingStarted,
        general,
        soilAnalysis,
        soilTexture,
        waterAnalysis,
        plantAnalysis,
        weatherAnalysis,
        groupunits,
        units,
        agricultureCriteria,
        locations,
        warehouse,
        address,
        crops,
        cropCycle,
        itemGroup,
        itemPrice,
        currency,
        items,
        asset,
        maintenance,
        stockMovement,
        plague,
        plagueStatus,
        plagueDamage,
        plagueDamageVariants,
        farms,
        disease,
        diseaseDamageVariants,
        diseaseCrop,
        integration,
        diseasePlague,
        diseaseCasual,
        equipment,
        role,
        user,
        assetMovement,
        bi,
        projectsTask,
        projectsBill,
        fieldTask,
        cropsActivity,
        reportDashBoard,
        appointment,
        phenotypes,
        phenologicalEvolution
    }
});

export default store
