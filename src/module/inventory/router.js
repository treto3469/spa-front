import {default as rules} from '@/middlewares/check-rules';

const Inventory = [
    {
        path: '/inventory',
        component: () => import('@/module/inventory/Base.vue'),
        children: [
            /*{
                path: 'base-inventory',
                name: 'base-inventory',
                component: () => import('@/module/inventory/BaseInventory.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Inventory',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.inventory',
                            disabled: true,
                            href: '/inventory/base-inventory',
                        }
                    ]
                }
            },*/
            // Asset
            {
                path: 'asset',
                name: 'asset',
                component: () => import('@/module/inventory/asset/Asset.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Asset',
                    domain: 'Asset',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.asset',
                            disabled: true,
                            href: '/inventory/asset',
                        },
                    ]
                }
            },
            {
                path: 'asset-movement',
                name: 'asset-movement',
                component: () => import('@/module/inventory/asset-movement/AssetMovement.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'AssetMovement',
                    domain: 'Asset',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.assetMovement',
                            disabled: true,
                            href: '/inventory/asset-movement',
                        },
                    ]
                }
            },
            {
                path: 'maintenance',
                name: 'maintenance',
                component: () => import('@/module/inventory/maintenance/Maintenance.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Maintenance',
                    domain: 'Asset',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.maintenance',
                            disabled: true,
                            href: '/inventory/maintenance',
                        },
                    ]
                }
            },
            // Inventory
            {
                path: 'warehouse',
                name: 'warehouse',
                component: () => import('@/module/inventory/warehouse/Warehouse.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Warehouse',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.warehouse',
                            disabled: true,
                            href: '/inventory/warehouse',
                        },
                    ]
                }
            },
            {
                path: 'items',
                name: 'items',
                component: () => import('@/module/inventory/items/Items.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Items',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.items',
                            disabled: true,
                            href: '/inventory/items',
                        },
                    ]
                }
            },
            {
                path: 'item-group',
                name: 'item-group',
                component: () => import('@/module/inventory/item-group/ItemGroup.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'ItemGroup',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.itemGroup',
                            disabled: true,
                            href: '/inventory/item-group'
                        },
                    ]
                }
            },
            {
                path: 'item-price',
                name: 'item-price',
                component: () => import('@/module/inventory/item-price/ItemPrice.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'ItemPrice',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.itemPrice',
                            disabled: true,
                            href: '/inventory/item-price'
                        },
                    ]
                }
            },
            {
                path: 'equipment',
                name: 'equipment',
                component: () => import('@/module/inventory/equipment/Equipment.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    title: 'Equipment',
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.config',
                            disabled: false,
                            href: '/configuration/base-config',
                        },
                        {
                            text: 'sideNav.equipment',
                            disabled: true,
                            href: '/inventory/equipment'
                        },
                    ]
                }
            },
            {
                path: 'stock-movement',
                name: 'stock-movement',
                component: () => import('@/module/inventory/stock-movement/StockMovement.vue'),
                beforeEnter: rules.navigate,
                meta: {
                    domain: 'Inventory',
                    breadcrumbs: [
                        {
                            text: 'sideNav.inventory',
                            disabled: true,
                            href: '/inventory/base-inventory',
                        },
                        {
                            text: 'sideNav.stockMovement',
                            disabled: true,
                            href: '/inventory/stock-movement'
                        },
                    ]
                }
            }
        ]
    }
];
export default Inventory;
