import JsZip from 'jszip';
import store from '@/store';
import tokml from 'tokml-es';
import {saveAs} from 'file-saver';
import * as turf from '@turf/turf';
import {kml} from '@tmcw/togeojson';

export default {
    methods: {
        exportFile(farm, format = 'kmz') {
            store.dispatch('general/showLoading');
            const geojson = this.$store.getters['locations/locationsList']
                .filter((f) => f.farm.id === farm.id);
            let doc = tokml({
                type: 'FeatureCollection',
                features: geojson.map((m) => JSON.parse(m.location).features[0])
            });
            doc = doc.replace('<Document>', `
            <Document id="root_doc">
            <Schema name="${farm.name}" id="${farm.name}">
                <SimpleField name="areaTotal" type="string"></SimpleField>
                <SimpleField name="descTalhao" type="string"></SimpleField>
                <SimpleField name="cdFazenda" type="string"></SimpleField>
                <SimpleField name="nomeFazenda" type="string"></SimpleField>
                <SimpleField name="cdTalhao" type="string"></SimpleField>
                <SimpleField name="cdZona" type="string"></SimpleField>
            </Schema>
            <Folder>
                <name>${farm.name}</name>
         `);
            doc = doc.replace('</Document>', '</Folder></Document>');
            const zip = new JsZip();
            zip.file('doc.kml', doc);
            zip.generateAsync({compression: 'DEFLATE', type: 'blob'})
                .then(function (content) {
                    const map = new Blob([content], {type: 'application/vnd.google-earth.kmz'});
                    saveAs(map, `${farm.name}.kmz`);
                    store.dispatch('general/hideLoading');
                });
        },
        loadFile(flag = true, loadLocations = false) {
            const fr = new FileReader();
            this.listMap = [];
            fr.onload = () => {
                const fileContent = fr.result;
                const xml = new DOMParser().parseFromString(fileContent, 'text/xml');
                this.processXML(xml, flag, loadLocations);
            };
            const file = flag ? this.itemSelected.upload.file : this.itemSelected.step3.file;
            if (file) {
                this.showLoading();
                if (file.type === 'application/vnd.google-earth.kmz') {
                    JsZip.loadAsync(file).then((zip) => {
                        return zip.file('doc.kml').async('string');
                    }).then((data) => {
                        const xml = new DOMParser().parseFromString(data, 'text/xml');
                        this.processXML(xml, flag, loadLocations);
                    });
                } else {
                    fr.readAsText(file);
                }
            }
        },
        processXML(xml, flag, loadLocations) {
            const result = kml(xml);
            const first = result.features[0];
            Object.entries(first.properties).forEach((e, k) => {
                this.listMap.push({
                    id: k + 1,
                    name: e[0],
                    val: e[1]
                });
            });
            this.listMap.push({id: 0, name: this.$t('farms.fields.automatic'), val: ''});

            const {geometry} = turf.center(
                loadLocations ?
                    {
                        type: 'FeatureCollection',
                        features: [
                            ...result.features,
                            ...this.$store.getters['locations/locationsList']
                                .map(m => JSON.parse(m.location).features[0])]
                    } : result
            );
            console.log(result);
            console.log(this.$store.getters['locations/locationsList']);

            if (flag) {
                this.itemSelected.upload.geoJsonUnit = result;
                this.itemSelected.upload.longitude = geometry.coordinates[0];
                this.itemSelected.upload.latitude = geometry.coordinates[1];
            } else {
                this.itemSelected.step3.geoJsonUnit = result;
                this.itemSelected.step3.defaultUnitCode.longitude = geometry.coordinates[0];
                this.itemSelected.step3.defaultUnitCode.latitude = geometry.coordinates[1];
            }
            this.hideLoading();
        }
    }
}
