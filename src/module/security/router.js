import {default as rules} from '@/middlewares/check-rules';

const Security = [
    // Security
    {
        path: '/security',
        component: () => import('@/module/security/Base.vue'),
        children: [
            {
                path: 'base-security',
                name: 'base-security',
                component: () => import('@/module/security/BaseSecurity.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Security',
                    domain: 'Security',
                    breadcrumbs: [
                        {
                            text: 'sideNav.security',
                            disabled: true,
                            href: '/security',
                        }
                    ]
                }
            },
            {
                path: 'role',
                name: 'role',
                component: () => import('@/module/security/role/Role.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    domain: 'Security',
                    breadcrumbs: [
                        {
                            text: 'sideNav.security',
                            disabled: false,
                            href: '/security/base-security',
                        },
                        {
                            text: 'sideNav.role',
                            disabled: true,
                            href: '/security/role',
                        },
                    ]
                }
            },
            {
                path: 'user',
                name: 'user',
                component: () => import('@/module/security/user/User.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    domain: 'Security',
                    breadcrumbs: [
                        {
                            text: 'sideNav.security',
                            disabled: false,
                            href: '/security/base-security',
                        },
                        {
                            text: 'sideNav.user',
                            disabled: true,
                            href: '/security/user',
                        },
                    ]
                }
            }
        ]
    }
];
export default Security;
