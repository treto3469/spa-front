import i18n from '@/plugins/i18n';

export default {
    allCycles: state => state.allCycles,
    pieTask: state => (cycle) => {
        const pieTask = {
            chart: {
                type: 'pie',
                plotShadow: false,
            },
            title: {
                text: i18n.t('reportDashBoard.statusTaskTitle'),
            },
            plotOptions: {
                pie: {
                    allowPointSelect: true,
                    cursor: 'pointer',
                    dataLabels: {
                        enabled: true,
                        format: '<b>{point.name}</b>: {y}'
                    }
                }
            },
            credits: {
                enabled: false
            },
            series: [
                {
                    name: i18n.t('reportDashBoard.cropCycles'),
                    colorByPoint: true,
                    data: [],
                }
            ],
            drilldown: {
                series: []
            },
            responsive: {rules: [{condition: {maxWidth: 400}}]}
        };
        pieTask.title.text += ' ' + cycle.title;
        const data = state.seriesData.find((f) => f.id === cycle.id);
        if (data) {
            pieTask.series[0].data = [].concat(
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.InTime'),
                    y: data.seriesData.time,
                    color: '#4CAF50',
                    drilldown: 'InTime'
                },
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.Warning'),
                    y: data.seriesData.warn,
                    color: '#E8E800',
                    drilldown: 'Warning'
                },
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.Delayed'),
                    y: data.seriesData.delay,
                    color: '#e83b36',
                    drilldown: 'Delayed'
                },
            );
            pieTask.drilldown.series = [].concat(
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.InTime'),
                    id: 'InTime',
                    data: data.drillData.time
                },
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.Warning'),
                    id: 'Warning',
                    data: data.drillData.warn
                },
                {
                    name: i18n.t('reportDashBoard.timeTaskStatus.Delayed'),
                    id: 'Delayed',
                    data: data.drillData.delay
                }
            );
        }
        return pieTask;
    },
    lineCost: state => (cycle) => {
        const lineCost = {
            chart: {
                type: 'column'
            },
            title: {
                text: i18n.t('reportDashBoard.lineCostTitle')
            },
            xAxis: {
                categories: [],
                title: {
                    text: i18n.t('reportDashBoard.costTask')
                },
                min: 0,
                max: 8,
                scrollbar: {
                    enabled: true
                }
            },
            yAxis: {
                title: {
                    text: i18n.t('reportDashBoard.costCurrency', {coin: state.coin})
                }
            },
            plotOptions: {
                line: {
                    dataLabels: {
                        enabled: true
                    },
                    enableMouseTracking: false
                }
            },
            credits: {
                enabled: false
            },
            series: [{data: []}],
        };
        lineCost.title.text += ' ' + cycle.title;
        const data = state.lineCost.find((f) => f.id === cycle.id);
        if (data) {
            lineCost.xAxis.categories = data.categories;
            lineCost.series = data.cost;
        }
        return lineCost;
    },
    lineArea: state => (cycle) => {
        const lineArea = {
            chart: {
                type: 'column'
            },
            title: {
                text: i18n.t('reportDashBoard.areaTaskTitle')
            },
            xAxis: {
                categories: [],
                title: {
                    text: i18n.t('reportDashBoard.costTask')
                },
                min: 0,
                max: 8,
                scrollbar: {
                    enabled: true
                }
            },
            yAxis: {
                title: {
                    text: i18n.t('reportDashBoard.areaTask')
                }
            },
            plotOptions: {
                line: {
                    dataLabels: {
                        enabled: true
                    },
                    enableMouseTracking: false
                }
            },
            credits: {
                enabled: false
            },
            series: [{data: []}]
        };
        lineArea.title.text += ' ' + cycle.title;
        const data = state.lineArea.find((f) => f.id === cycle.id);
        if (data) {
            lineArea.xAxis.categories = data.categories;
            lineArea.series = data.area;
        }
        return lineArea;
    }
}
