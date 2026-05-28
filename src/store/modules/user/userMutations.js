export default {
  SET_CURRENT_USER (state, currentUserData) {
    state.currentUser = currentUserData
  },
  SET_UPDATING (state, updating) {
    state.updating = updating
  },
  SET_CURRENT_AVATAR (state, avatar) {
    state.currentUser.avatar = avatar
  },
  SET_LOCATION (state, geoData) {
    state.currentLocation = geoData
  },
  SET_TOKEN (state, token) {
    state.fcmToken = token
  },
  SET_CURRENT_VENDOR (state, vendor) {
    state.currentVendor = vendor
  },
  SYNC_CURRENTUSER_FRIENDS (state, friends) {
    state.currentUser.friends = friends
  }
}
