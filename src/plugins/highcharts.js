import Vue from 'vue';
import HighchartsVue from 'highcharts-vue';
import Highcharts from 'highcharts';
import windbarbInit from 'highcharts/modules/windbarb';
import stockInit from 'highcharts/modules/stock';
import drilldown from 'highcharts/modules/drilldown';
import exporting from 'highcharts/modules/exporting';
import exportdata from 'highcharts/modules/export-data';

windbarbInit(Highcharts);
stockInit(Highcharts);
drilldown(Highcharts);
exporting(Highcharts);
exportdata(Highcharts);

Vue.use(HighchartsVue, {
    tagName: 'charts',
    highcharts: Highcharts
});
