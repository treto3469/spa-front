import {default as rules} from '@/middlewares/check-rules';

const Analysis = [
    // Analysis
    {
        path: '/analysis',
        component: () => import('@/module/analysis/Base.vue'),
        children: [
            {
                path: 'base-analysis',
                name: 'base-analysis',
                component: () => import('@/module/analysis/BaseAnalysis.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Analysis',
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: true,
                            href: '/analysis',
                        }
                    ]
                }
            },
            {
                path: 'soil-analysis',
                name: 'soil-analysis',
                component: () => import('@/module/analysis/soil-analysis/SoilAnalysis.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Soil',
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: false,
                            href: '/analysis/base-analysis',
                        },
                        {
                            text: 'sideNav.soilAnalysis',
                            disabled: true,
                            href: '/analysis/soil-analysis',
                        },
                    ]
                }
            },
            {
                path: 'soil-texture',
                name: 'soil-texture',
                component: () => import('@/module/analysis/soil-texture/SoilTexture.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Texture',
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: false,
                            href: '/analysis/base-analysis',
                        },
                        {
                            text: 'sideNav.soilTexture',
                            disabled: true,
                            href: '/analysis/soil-texture',
                        },
                    ]
                }
            },
            {
                path: 'water-analysis',
                name: 'water-analysis',
                component: () => import('@/module/analysis/water-analysis/WaterAnalysis.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Water',
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: false,
                            href: '/analysis/base-analysis',
                        },
                        {
                            text: 'sideNav.waterAnalysis',
                            disabled: true,
                            href: '/analysis/water-analysis',
                        },
                    ]
                }
            },
            {
                path: 'weather-analysis',
                name: 'weather-analysis',
                component: () => import('@/module/analysis/weather-analysis/WeatherAnalysis.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: true,
                            href: '/analysis',
                        },
                        {
                            text: 'sideNav.weatherAnalysis',
                            disabled: true,
                            href: '/analysis/weather-analysis',
                        },
                    ]
                }
            },
            {
                path: 'plant-analysis',
                name: 'plant-analysis',
                component: () => import('@/module/analysis/plant-analysis/PlantAnalysis.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Plant',
                    domain: 'Analysis',
                    breadcrumbs: [
                        {
                            text: 'sideNav.analysis',
                            disabled: false,
                            href: '/analysis/base-analysis',
                        },
                        {
                            text: 'sideNav.plantAnalysis',
                            disabled: true,
                            href: '/analysis/plant-analysis',
                        },
                    ]
                }
            }]
    }
];
export default Analysis;
