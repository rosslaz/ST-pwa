import PublicLayout from '../layout/PublicLayout.vue'
import DashboardLayout from '../layout/DashboardLayout.vue'

// single pages
import homePage from '../pages/Home.vue'
import loginPage from '../pages/Login.vue'
import registrationPage from '../pages/Register.vue'
import notFoundPage from '../pages/NotFound.vue'
import accountProfilePage from '../pages/account/Profile.vue'
import myProductsPage from '../pages/dashboard/Products.vue'
import productView from '../pages/dashboard/Product.vue'
import newProductPage from '../pages/shop/NewProduct.vue'
import editProduct from '../pages/shop/EditProduct.vue'
import notificationsPage from '../pages/account/Notifications.vue'
import shopProducts from '../pages/shop/MyProducts.vue'
import newThread from '../pages/messages/NewThread.vue'
import threads from '../pages/messages/Threads.vue'
import conversation from '../pages/messages/Conversation.vue'
import pendingProducts from '../pages/superadmin/PendingProducts.vue'
import contacts from '../pages/contacts/List.vue'
import ProductThreads from '../pages/messages/ProductThreads.vue'

import { DOMAIN_TITLE } from '../.env'
import EditGroup from '../pages/contacts/EditGroup.vue'
import Billing from '../pages/account/Billing.vue'

export const routes = [
  {
    path: '/',
    component: PublicLayout,
    meta: { title: `${DOMAIN_TITLE} | welcome` },
    children: [
      {
        path: '',
        name: 'index',
        component: homePage
      },
      {
        path: 'login',
        name: 'login',
        component: loginPage,
        meta: { title: `${DOMAIN_TITLE} | login` }
      },
      {
        path: 'register',
        name: 'register',
        component: registrationPage,
        meta: { title: `${DOMAIN_TITLE} | register` }
      }
    ]
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | dashboard` },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: myProductsPage
      },
      {
        path: 'products/new',
        name: 'products.new',
        component: newProductPage
      },
      {
        path: 'products/pending',
        name: 'superadmin.pending_products',
        component: pendingProducts
      }
    ]
  },
  {
    path: '/account',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | profile settings` },
    children: [
      {
        path: '',
        name: 'account',
        component: homePage
      },
      {
        path: 'profile',
        name: 'account.profile',
        component: accountProfilePage
      },
      {
        path: 'billing',
        name: 'account.billing',
        component: Billing
      },
      {
        path: 'notifications',
        name: 'account.notifications',
        component: notificationsPage
      }
    ]
  },
  {
    path: '/shop',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | shop` },
    children: [
      {
        path: ':id',
        name: 'shop.products',
        component: shopProducts
      },
      {
        path: '/product/edit/:id',
        name: 'products.edit',
        component: editProduct
      }
    ]
  },
  {
    path: '/messaging',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | messaging` },
    children: [
      {
        path: '',
        name: 'messaging.threads',
        component: threads
      },
      {
        path: 'new_thread/:id',
        name: 'messaging.new_thread',
        component: newThread
      },
      {
        path: 'conversation/:id',
        name: 'messaging.conversation',
        component: conversation
      },
      {
        path: 'product/:id',
        name: 'messaging.product',
        component: ProductThreads
      }
    ]
  },
  {
    path: '/contacts',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | contacts` },
    children: [
      {
        path: '',
        name: 'contacts.list',
        component: contacts
      },
      {
        path: '/groups',
        name: 'contacts.groups.create',
        component: EditGroup
      },
      {
        path: '/groups/:id',
        name: 'contacts.groups.edit',
        component: EditGroup
      }
    ]
  },
  {
    path: '/products',
    component: DashboardLayout,
    meta: { isAuth: true, title: `${DOMAIN_TITLE} | product` },
    children: [

      {
        path: 'view/:id',
        name: 'products.view',
        component: productView
      }
    ]
  },
  {
    path: '*',
    component: notFoundPage,
    meta: { title: `${DOMAIN_TITLE} | not found` }
  }
]
