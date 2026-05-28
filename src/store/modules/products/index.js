import state from './productsState'
import mutations from './productsMutations'
import getters from './productsGetters'
import actions from './productsActions'

export default {
  namespaced: true,
  state,
  mutations,
  getters,
  actions
}
