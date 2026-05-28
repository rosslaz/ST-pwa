/**
 * import and init global mixins
 */

import Vue from 'vue'

import currentLocation from '../mixins/currentLocation'
import currentUser from '../mixins/currentUser'
import jumpTo from '../mixins/jumpTo'
import formatDateTime from '../mixins/formatDateTime'
import webClient from '../mixins/webClient'

Vue.mixin(currentLocation)
Vue.mixin(currentUser)
Vue.mixin(jumpTo)
Vue.mixin(formatDateTime)
Vue.mixin(webClient)
