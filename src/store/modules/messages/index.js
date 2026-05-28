import state from './messagesState'
import mutations from './messagesMutations'
import getters from './messagesGetters'
import actions from './messagesActions'

export default {
  namespaced: true,
  state,
  mutations,
  getters,
  actions
}
