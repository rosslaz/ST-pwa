import Vue from 'vue'

import App from './layout/App.vue'
import router from './router'
import store from './store'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import Croppa from 'vue-croppa'
import VueGeolocation from 'vue-browser-geolocation'
// import firebaseMessaging from './firebase'

import './mixins'
import './plugins'
import './thirdParty'
import './assets/styles/main.css'
import './assets/fonts/bebasneue.css'
import 'vue-croppa/dist/vue-croppa.css'
import './registerServiceWorker'
import vuetify from './plugins/vuetify'
import { VueMaskDirective } from 'v-mask'
import VueLazyload from 'vue-lazyload'
import VueClipboard from 'vue-clipboard2'

Vue.config.productionTip = false

window.Echo = null

// Vue.prototype.$messaging = firebaseMessaging

library.add(faSpinner)
Vue.component('font-awesome-icon', FontAwesomeIcon)

Vue.use(VueLazyload)
VueClipboard.config.autoSetContainer = true
Vue.use(VueClipboard)
Vue.use(Croppa)
Vue.use(VueGeolocation)
Vue.use(require('vue-moment'))

Vue.directive('mask', VueMaskDirective)

Vue.filter('getAvatar', function (user) {
  if (!user.profile_photo) return user.avatar.url
  else return user.profile_photo.url
})

Vue.filter('toCurrency', function (value) {
  value = parseFloat(value)
  if (typeof value !== 'number') {
    return value
  }
  var formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 5
  })
  return formatter.format(value)
})

Vue.filter('fromName', function (user, logged_user) {
  if (user.id === logged_user.id) return 'You'
  return user.first_name + ' ' + user.last_name
})
Vue.filter('listNames', function (participants) {
  var names = participants.map(participant => `${participant.user.first_name} ${participant.user.last_name}`)
  return names.join(', ')
})

new Vue({
  name: 'Root',
  router,
  store,

  mounted () {
    store.commit('dom/SET_WINDOW_WIDTH', window.innerWidth)
    window.addEventListener('resize', () => store.commit('dom/SET_WINDOW_WIDTH', window.innerWidth))
  },

  beforeDestroy () {
    window.removeEventListener('resize', () => store.commit('dom/SET_WINDOW_WIDTH', window.innerWidth))
  },

  vuetify,
  render: h => h(App)
}).$mount('#app')
