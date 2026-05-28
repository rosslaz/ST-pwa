import { UsersService } from '@/services/users.service'

export default {
  getCurrent ({ commit, state }) {
    return UsersService.getCurrent()
      .then(user => {
        commit('SET_CURRENT_USER', user.data)
        if (JSON.stringify(state.currentVendor) === '{}' || state.currentVendor === null) commit('SET_CURRENT_VENDOR', user.data.vendors[0])
      })
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  updateProfile ({ commit }, user) {
    commit('SET_UPDATING', true)
    return UsersService.updateProfile(user)
      .then(user => {
        commit('SET_CURRENT_USER', user.data)
        commit('SET_UPDATING', false)
      })
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  updateAvatar ({ commit }, blob) {
    commit('SET_UPDATING', true)
    return UsersService.updateAvatar(blob)
      .then(avatar => {
        commit('SET_CURRENT_AVATAR', avatar.data)
        commit('SET_UPDATING', false)
      })
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  updateLocation ({ commit }, geodata) {
    commit('SET_LOCATION', geodata)
    return UsersService.setLocation(geodata)
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  updateFcmToken ({ commit }, token) {
    commit('SET_TOKEN', token)
    return UsersService.updateFcmToken(token)
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  }
}
