export default {
  //
  SET_ALL_NOTIFICATIONS (state, notifications) {
    notifications = notifications.map((notification) => {
      if (notification.message === 'also commented on ###\'s post') {
        notification.message = 'also commented on ' + notification.data.commentable_owner_name + '\'s post'
      }
      return notification
    })
    state.notifications = notifications
  },
  PREPEND_NOTIFICATION (state, notification) {
    if (notification.message === 'also commented on ###\'s post') {
      notification.message = 'also commented on ' + notification.data.commentable_owner_name + '\'s post'
    }
    state.notifications.unshift(notification)
    const audio = new Audio('/sounds/positive-notification.mp3')
    audio.play()
  },
  REMOVE_NOTIFICATION (state, notification) {
    const index = state.notifications.map(function (e) { return e.id }).indexOf(notification.id)
    if (index >= 0) state.notifications.splice(index, 1)
  }
}
