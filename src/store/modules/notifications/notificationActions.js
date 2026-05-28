import { NotificationsService } from '@/services/notifications.service'
export default {
  //
  loadNotifications ({ commit }) {
    return NotificationsService.getNotifications()
      .then((response) => commit('SET_ALL_NOTIFICATIONS', response.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  prependNotification ({ commit }, notification) {
    commit('PREPEND_NOTIFICATION', notification)
  },
  deleteNotification ({ commit }, notification) {
    return NotificationsService.deleteNotification(notification.id)
      .then(() => commit('REMOVE_NOTIFICATION', notification))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  }
}
