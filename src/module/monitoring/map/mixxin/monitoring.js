import * as _ from 'lodash';
import moment from 'moment';
import ladybug from '@/assets/img/ladybug.png';
import bacteria from '@/assets/img/bacteria.png';
import pattern from '@/assets/img/pattern.png';

export default {
    methods: {
        loadMapComplete() {
            this.cropCycleSelected = this.cropCycleList[0];
            this.dataLayer = this.getDataLocations();
            this.$refs.mapMonitor.map.getSource('LocationsSource').setData(this.dataLayer);
            this.legendsCrop = this.legendsList();

            this.$refs.mapMonitor.map.loadImage(ladybug, (err, img) => {
                if (err) {
                    throw err;
                }
                this.$refs.mapMonitor.map.addImage('ladybug', img);
            });
            this.$refs.mapMonitor.map.loadImage(bacteria, (err, img) => {
                if (err) {
                    throw err;
                }
                this.$refs.mapMonitor.map.addImage('bacteria', img);
            });
            this.$refs.mapMonitor.map.loadImage(pattern, (err, img) => {
                if (err) {
                    throw err;
                }
                this.$refs.mapMonitor.map.addImage('pattern', img);
            });
            this.$refs.mapMonitor.map.addLayer({
                id: 'ResistantVariety',
                type: 'fill',
                source: 'LocationsSource',
                filter: ['==', 'isResistant', true],
                paint: {'fill-pattern': 'pattern'}
            });
            this.$refs.mapMonitor.map.addLayer(this.layer);
            this.$refs.mapMonitor.onClickLayerAction();
            this.$refs.mapMonitor.map.addLayer({
                id: 'DiseasePlague',
                type: 'symbol',
                source: 'LocationsSource',
                layout: {
                    'icon-image': ['get', 'imageName'],
                    'text-field': ['format', ['upcase', ['get', 'descTalhao']], {'font-scale': .9}],
                    'text-size': ['interpolate', ['linear'], ['zoom'], 6, 2, 12, 8, 18, 16],
                    'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
                    'text-offset': [0, 0.5],
                    'text-anchor': 'top',
                    'visibility': 'none'
                }
            });
            this.$refs.mapMonitor.map.addLayer({
                id: 'TaskStatusLayer',
                source: 'LocationsSource',
                type: 'fill',
                paint: {
                    'fill-color': [
                        'interpolate',
                        ['linear'],
                        ['get', 'taskStatus'],
                        0, '#f7eff2',
                        1, '#4CAF50',
                        2, '#E8E800',
                        3, '#e83b36'
                    ],
                    'fill-outline-color': 'rgb(22,22,22)',
                    'fill-opacity': 0.75
                },
                layout: {visibility: 'none'}
            });
            this.$refs.mapMonitor.map.addLayer({
                id: 'PhenologicalEvolutionColor',
                source: 'LocationsSource',
                type: 'fill',
                paint: {
                    'fill-color': [
                        'interpolate',
                        ['linear'],
                        ['get', 'colorPhe'],
                        0, '#f7eff2',
                        1, '#4CAF50',
                        2, '#E8E800',
                        3, '#e83b36'
                    ],
                    'fill-outline-color': 'rgb(22,22,22)',
                    'fill-opacity': 0.75
                },
                layout: {visibility: 'none'}
            });
            this.$refs.mapMonitor.map.addLayer({
                id: 'PhenologicalEvolution',
                type: 'symbol',
                source: 'LocationsSource',
                layout: {
                    'text-field': ['format',
                        ['upcase', ['get', 'descTalhao']], {'font-scale': .9},
                        ' - ', ['upcase', ['get', 'descPhe']], {'font-scale': .9},
                    ],
                    'text-size': ['interpolate', ['linear'], ['zoom'], 6, 2, 12, 8, 18, 16],
                    'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
                    'visibility': 'none'
                }
            });
        },
        getDataLocations() {
            this.storeData = [];
            const statesPhe = [];
            const dataLayer = {type: 'FeatureCollection', features: []};
            for (const locationItem of this.locationsList) {
                const location = JSON.parse(locationItem.location).features[0];
                const objStore = {
                    id: locationItem.id,
                    tasks: [],
                    variety: null,
                    health: [],
                    phenological: []
                };

                location.properties.state = locationItem.state;
                location.properties.idLocation = locationItem.id;

                this.projectTaskList
                    .filter((f) => f.project.id === this.cropCycleSelected.project.id &&
                        f.locationList.find((l) => l.location.id === locationItem.id))
                    .forEach((f) => {
                        const location = f.locationList.find((f) => f.location.id === locationItem.id);
                        objStore.tasks.push({
                            id: f.id,
                            title: f.title,
                            taskStatus: f.taskStatus,
                            idLocation: locationItem.id,
                            planArea: location.planArea,
                            realArea: location.realArea,
                            progress: location.progress,
                            timeTaskStatus: location.timeTaskStatus,
                            taskAppointmentList: f.taskAppointmentList
                        });
                    });

                const {Working} = _.groupBy(objStore.tasks, 'taskStatus');
                if (Working && Working.length > 0) {
                    const {Delayed, Warning, InTime} = _.groupBy(Working, 'timeTaskStatus');
                    if (Delayed) {
                        location.properties.taskStatus = 3;
                    } else if (Warning) {
                        location.properties.taskStatus = 2;
                    } else if (InTime) {
                        location.properties.taskStatus = 1;
                    }
                } else {
                    location.properties.taskStatus = 0;
                }


                const find = this.cropCycleSelected.cropCycleVarietyList.find((f) => f.location === locationItem.id);
                if (find) {
                    location.properties.isVariety = true;
                    location.properties.varietyId = find.variety.id;
                    objStore.variety = find;
                    //location.properties.isResistant = find.resistant;
                    location.properties.isResistant = Math.random() > 0.5;
                } else {
                    location.properties.isVariety = false;
                }

                const plag = this.cropCycleSelected.detectedPlagueList
                    .filter((f) => f.locationList.find((l) => l === locationItem.id))
                    .map((m) => ({type: 'plague', ...m}));
                const dise = this.cropCycleSelected.detectedDiseaseList
                    .filter((f) => f.locationList.find((l) => l === locationItem.id))
                    .map((m) => ({type: 'disease', ...m}));
                objStore.health = [].concat(plag, dise);

                if (plag.length > 0) {
                    location.properties.imageName = 'ladybug';
                } else if (dise.length > 0) {
                    location.properties.imageName = 'bacteria';
                } else {
                    location.properties.imageName = null;
                }
                objStore.phenological = _.sortBy(this.phenologicalEvolutionList
                        .filter((f) =>
                            (f.location.id === locationItem.id && f.cropCycle.id === this.cropCycleSelected.id)),
                    'changeDate');


                if (objStore.phenological.length > 0) {
                    const {state, changeDate} = objStore.phenological[objStore.phenological.length - 1];
                    statesPhe.push(state.phenologicalState);
                    location.properties.descPhe = state.phenologicalState.name.split(' ')[0];
                    const diff = moment(Date.now()).diff(changeDate, 'days') - state.days;
                    if (state.lastOrder) {
                        location.properties.colorPhe = 1;
                    } else if (diff < 2) {
                        location.properties.colorPhe = 1;
                    } else if (diff >= 2 && diff <= 5) {
                        location.properties.colorPhe = 2;
                    } else if (diff > 5) {
                        location.properties.colorPhe = 3;
                    }
                } else {
                    location.properties.colorPhe = 0;
                }

                dataLayer.features.push(location);
                this.storeData.push(objStore);
            }
            this.legendsPhenological = _.keys(_.groupBy(statesPhe, 'name'));
            return dataLayer;
        },
        legendsList() {
            const list = [];
            this.layer.paint['fill-color'] = [
                'interpolate',
                ['linear'],
                ['get', 'varietyId']
            ];

            const cropVariety = this.cropCycleSelected.crop.varietyList;
            _.forEach(_.groupBy(this.cropCycleSelected.cropCycleVarietyList, 'variety.id'), (v, k) => {
                const variety = cropVariety.find((f) => f.id === parseInt(k));
                this.layer.paint['fill-color'].push(variety.id);
                this.layer.paint['fill-color'].push(variety.color.slice(0, 7));
                list.push(variety);
            });

            if (list.length === 0) {
                this.layer.paint =
                    {'fill-color': 'rgb(252,243,248)', 'fill-outline-color': 'rgb(22,22,22)', 'fill-opacity': 0.75};
            }
            return list;
        },
        onChangeNav(type) {
            this.sheet = false;
            this.navBottom = type;
            this.$refs.mapMonitor.map.setLayoutProperty('PhenologicalEvolution', 'visibility', 'none');
            this.$refs.mapMonitor.map.setLayoutProperty('DiseasePlague', 'visibility', 'none');
            this.$refs.mapMonitor.map.setLayoutProperty('TaskStatusLayer', 'visibility', 'none');
            this.$refs.mapMonitor.map.setLayoutProperty('CropVariety', 'visibility', 'none');
            this.$refs.mapMonitor.map.setLayoutProperty('ResistantVariety', 'visibility', 'none');
            this.$refs.mapMonitor.map.setLayoutProperty('PhenologicalEvolutionColor', 'visibility', 'none');

            switch (type) {
                case 'crop':
                    this.$refs.mapMonitor.map.setLayoutProperty('CropVariety', 'visibility', 'visible');
                    this.$refs.mapMonitor.map.setLayoutProperty('ResistantVariety', 'visibility', 'visible');
                    break;
                case 'task':
                    this.$refs.mapMonitor.map.setLayoutProperty('TaskStatusLayer', 'visibility', 'visible');
                    break;
                case 'bug':
                    this.$refs.mapMonitor.map.setLayoutProperty('DiseasePlague', 'visibility', 'visible');
                    break;
                case 'phenological':
                    this.$refs.mapMonitor.map.setLayoutProperty('PhenologicalEvolution', 'visibility', 'visible');
                    this.$refs.mapMonitor.map.setLayoutProperty('PhenologicalEvolutionColor', 'visibility', 'visible');
                    break;
            }
        },
        showDataTimeLine(task) {
            this.dataTimeLine = task;
            this.showDrawer = !this.showDrawer;
        },
        changeFilter(filter) {
            if (filter.length === 0) {
                this.$refs.mapMonitor.map.getSource('LocationsSource').setData(this.dataLayer);
            } else {
                const layers = {
                    type: 'FeatureCollection',
                    features: this.dataLayer.features.map((m) => {
                        const map = JSON.parse(JSON.stringify(m));
                        const data = this.storeData.find((f) => f.id === m.properties.idLocation);
                        const status = data.tasks.filter((f) => {
                            const i = filter.find((s) => s.id === f.id);
                            if (i) {
                                return f;
                            }
                        });
                        if (status.length > 0) {
                            const {Delayed, Warning, InTime} = _.groupBy(status, 'timeTaskStatus');
                            if (Delayed) {
                                map.properties.taskStatus = 3;
                            } else if (Warning) {
                                map.properties.taskStatus = 2;
                            } else if (InTime) {
                                map.properties.taskStatus = 1;
                            }
                        } else {
                            map.properties.taskStatus = 0;
                        }
                        return map;
                    })
                };
                this.$refs.mapMonitor.map.getSource('LocationsSource').setData(layers);
            }
        },
        loadCropCycleSelected() {
            this.showLoading();
            this.dataLayer = this.getDataLocations();
            this.$refs.mapMonitor.map.getSource('LocationsSource').setData(this.dataLayer);
            this.legendsCrop = this.legendsList();
            this.$refs.mapMonitor.map.removeLayer('CropVariety');
            this.$refs.mapMonitor.map.addLayer(this.layer);
            this.hideLoading();
        }
    }
}
