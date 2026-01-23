import {default as rules} from '@/middlewares/check-rules';

const Configuration = [
    // Configuration
    {
        path: '/configuration',
        component: () => import('@/module/configuration/Base.vue'),
        children: [
            {
                path: 'base-config',
                name: 'base-config',
                component: () => import('@/module/configuration/BaseConfig.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Configuration',
                    domain: 'Configuration',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        }
                    ]
                }
            },
            /*{
                path: '/configuration/currency',
                name: 'currency',
                component: () => import('@/module/configuration/currency/Currency.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    domain: 'Configuration',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: true,
                            href: '/',
                        },
                        {
                            text: 'sideNav.currency',
                            disabled: true,
                            href: '/configuration/currency',
                        },
                    ]
                }
            },*/
            // Location
            {
                path: 'farms',
                name: 'farms',
                component: () => import('@/module/configuration/farms/Farms.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Farms',
                    domain: 'Location',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.farms',
                            disabled: true,
                            href: '/configuration/farms',
                        },
                    ]
                }
            },
            {
                path: 'address',
                name: 'address',
                component: () => import('@/module/configuration/address/Address.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Address',
                    domain: 'Configuration',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.address',
                            disabled: true,
                            href: '/configuration/address',
                        },
                    ]
                }
            },
            // Nomenclature
            {
                path: 'nomenclature/units',
                name: 'units',
                component: () => import('@/module/configuration/units/Units.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Units',
                    domain: 'Nomenclature',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.units',
                            disabled: true,
                            href: '/configuration/nomenclature/units',
                        },
                    ]
                }
            },
            {
                path: 'nomenclature/agriculture-criteria',
                name: 'agriculture-criteria',
                component: () => import('@/module/configuration/agriculture-criteria/AgricultureCriteria.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'AgricultureCriteria',
                    domain: 'Nomenclature',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.agricultureCriteria',
                            disabled: true,
                            href: '/configuration/nomenclature/agriculture-criteria',
                        },
                    ]
                }
            },
            {
                path: 'nomenclature/field-task',
                name: 'field-task',
                component: () => import('@/module/configuration/field-task/FieldTask.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'FieldTask',
                    domain: 'Nomenclature',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.fieldTask',
                            disabled: true,
                            href: '/configuration/nomenclature/field-task',
                        },
                    ]
                }
            },
            {
                path: 'nomenclature/phenotypes',
                name: 'phenotypes',
                component: () => import('@/module/configuration/phenotypes/Phenotypes.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Phenotypes',
                    domain: 'Nomenclature',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.phenotypes',
                            disabled: true,
                            href: '/configuration/nomenclature/phenotypes',
                        },
                    ]
                }
            }]
    }
];
export default Configuration;
