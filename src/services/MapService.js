import {client, clientServer, mapBoxAPI} from './HttpService'
import axios from 'axios'

const MapService = {
    /*bbox(paramters) {
        return client.post('/map/bbox', paramters);
    },

    descFields(unidades) {
        return client.get(`/map/descricao-talhoes?unidades=${unidades}`);
    },

    fields() {
        return client.get(`/map/all`);
    },

    allFarms() {
        return client.get(`/map/todas-fazendas`);
    },

    findFieldsByFilter({farmId, blockId, fieldId}) {
        return client.get(`/map/busca-talhoes-por-filtro?fazenda=${farmId}&zona=${blockId}&talhao=${fieldId}`);
    },

    firstFieldCoordinates(lt) {
        return client.get(`/map/primeira-coordenada-talhoes?unidades=${lt.unidades}` +
            `&fazendas=${lt.fazendas}` +
            `&zonas=${lt.zonas}` +
            `&talhoes=${lt.talhoes}` +
            `&idTalhoes=${lt.idTalhoes}`);
    },

    source(url) {
        return axios({url: url, method: 'GET'});
    },

    descFieldSource(cdClient, cdBranch) {
        return clientServer.get(`/v1/desc_talhao/unidade/${cdClient}/${cdBranch}`);
    },

    mapBoxGenerateRoute(coordinates) {
        return mapBoxAPI.get(`directions/v5/mapbox/driving/${coordinates}` +
            `?steps=true` +
            `&continue_straight=false` +
            `&geometries=geojson` +
            `&access_token=${process.env.VUE_APP_MAPBOX_KEY}`);
    },*/
    countryList() {
        return axios({url: `https://restcountries.eu/rest/v2/all`, method: 'GET'});
    }
    /*async countryList() {
        const response = await fetch(`https://restcountries.eu/rest/v2/all`);
        const data = await response.json();
        return {data};
    }*/
};

export default MapService
