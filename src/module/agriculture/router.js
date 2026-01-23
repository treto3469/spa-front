import {default as rules} from '@/middlewares/check-rules';

const Agriculture = [
    // Agriculture
    {
        path: '/agriculture',
        component: () => import('@/module/agriculture/Base.vue'),
        children: [
            {
                path: 'crops',
                name: 'crops',
                component: () => import('@/module/agriculture/crops/crops/Crops.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Crops',
                    domain: 'Agriculture',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.crops',
                            disabled: true,
                            href: '/agriculture/crops'
                        },
                    ]
                }
            },
            {
                path: 'crops-activity',
                name: 'crops-activity',
                component: () => import('@/module/agriculture/crops/crops-activity/CropsActivity.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'CropsActivity',
                    domain: 'Agriculture',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.cropsActivity',
                            disabled: true,
                            href: '/agriculture/crops-activity'
                        },
                    ]
                }
            },
            {
                path: 'cycle',
                name: 'cycle',
                component: () => import('@/module/agriculture/crops-cycle/crop-cycle/CropCycle.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'CropCycle',
                    domain: 'Agriculture',
                    breadcrumbs: [
                        {
                            text: 'sideNav.agriculture',
                            disabled: true,
                            href: '/',
                        },
                        {
                            text: 'sideNav.cropCycle',
                            disabled: true,
                            href: '/agriculture/crops-cycle'
                        },
                    ]
                }
            },
            {
                path: 'plague',
                name: 'plague',
                component: () => import('@/module/agriculture/plague/plague/Plague.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Plague',
                    domain: 'Agriculture',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.plague',
                            disabled: true,
                            href: '/agriculture/plague'
                        },
                    ]
                }
            },
            {
                path: 'disease',
                name: 'disease',
                component: () => import('@/module/agriculture/disease/disease/Disease.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Disease',
                    domain: 'Agriculture',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.disease',
                            disabled: true,
                            href: '/agriculture/disease'
                        },
                    ]
                }
            },
            {
                path: 'disease-plague',
                component: () => import('@/module/agriculture/disease-plague/Base.vue'),
                children: [
                    {
                        path: 'disease-plague',
                        name: 'disease-plague',
                        component: () => import('@/module/agriculture/disease-plague/DiseasePlague.vue'),
                        beforeEnter: rules.navigate,
                        meta: {
                            title: 'Filter',
                            domain: 'Agriculture',
                            breadcrumbs: [
                                {
                                    text: 'sideNav.agriculture',
                                    disabled: true,
                                    href: '/',
                                },
                                {
                                    text: 'sideNav.vegetableHealth',
                                    disabled: true,
                                    href: '/agriculture/disease-plague/disease-plague'
                                },
                            ]
                        }
                    },
                    {
                        path: 'disease-view',
                        name: 'disease-view',
                        component: () => import('@/module/agriculture/disease-plague/DiseaseView.vue'),
                        beforeEnter: rules.navigate,
                        meta: {
                            title: 'Disease View',
                            domain: 'Agriculture',
                            breadcrumbs: [
                                {
                                    text: 'sideNav.agriculture',
                                    disabled: true,
                                    href: '/',
                                },
                                {
                                    text: 'sideNav.vegetableHealth',
                                    disabled: false,
                                    href: '/agriculture/disease-plague/disease-plague'
                                },
                                {
                                    text: 'disease.table.title',
                                    disabled: true,
                                    href: '/agriculture/disease-plague/disease-view'
                                },
                            ]
                        }
                    },
                    {
                        path: 'plague-view',
                        name: 'plague-view',
                        component: () => import('@/module/agriculture/disease-plague/PlagueView.vue'),
                        beforeEnter: rules.navigate,
                        meta: {
                            title: 'Plague View',
                            domain: 'Agriculture',
                            breadcrumbs: [
                                {
                                    text: 'sideNav.agriculture',
                                    disabled: true,
                                    href: '/',
                                },
                                {
                                    text: 'sideNav.vegetableHealth',
                                    disabled: false,
                                    href: '/agriculture/disease-plague/disease-plague'
                                },
                                {
                                    text: 'plague.table.title',
                                    disabled: true,
                                    href: '/agriculture/disease-plague/plague-view'
                                },
                            ]
                        }
                    }
                ]
            }
        ]
    }
];
export default Agriculture;
