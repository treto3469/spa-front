import Vue from 'vue';
import Vuetify from 'vuetify';
import 'vuetify/dist/vuetify.min.css';

Vue.use(Vuetify);

const opts = {
  theme: {
    options: {
      customProperties: true,
    },
    themes: {
      light: {
        primary: '#2497d3',
        secondary: '#37A98C',
        accent: '#82B1FF',
        error: '#e83b36',
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#E8E800',
        neuter: '#232323',
        white: '#FFFFFF',
        gray: '#6c757d',
        metal: '#ebebeb',
        brown_lighten: '#BBDEFB',
      },
      dark: {
        primary: '#2497d3',
        secondary: '#37A98C',
        accent: '#82B1FF',
        error: '#e83b36',
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#E8E800',
        neuter: '#232323',
        white: '#FFFFFF',
        gray: '#6c757d',
        metal: '#ebebeb',
        brown_lighten: '#BBDEFB',
      }
    },
  },
};

export default new Vuetify(opts);
