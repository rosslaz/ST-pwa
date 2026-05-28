/**
 * permissions notification module
 */
export default {
  namespaced: true,
  state: {
    location: '',
    notifications: ''
  },

  mutations: {
    SET_LOCATION_PERMISSION (state, status) {
      state.location = status
    },
    SET_NOTIFICATIONS_PERMISSION (state, status) {
      state.notifications = status
    }
  },

  getters: {
    getLocationPermission: (state) => state.location,
    getNotificationsPermission: (state) => state.notifications
  },

  actions: {
    setLocationPermission ({ commit }, status) {
      commit('SET_LOCATION_PERMISSION', status)
    },
    setNotificationsPermission ({ commit }, status) {
      commit('SET_NOTIFICATIONS_PERMISSION', status)
    }
  }

}
