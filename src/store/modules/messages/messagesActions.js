import { MessagesService } from '@/services/messages.service'
export default {
  //
  newThread ({ commit }, thread) {
    commit('NEW_THREAD_STATUS', 'submitting')
    return MessagesService.newThread(thread)
      .then(thread => commit('NEW_THREAD_SUCCESS', thread.data))
      .then(() => commit('SET_NEW_THREAD_SUBJECT', ''))
      .then(() => commit('SET_NEW_THREAD_MESSAGE', ''))
      .then(() => commit('SET_NEW_THREAD_PRODUCT', null))
      .then(() => commit('PREPEND_MESSAGING_THREADS', thread))
      .then(() => commit('NEW_THREAD_STATUS', ''))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  getThreads ({ commit }) {
    return MessagesService.getThreads()
      .then(threads => commit('SET_MESSAGING_THREADS', threads.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  getThread ({ commit }, thread_id) {
    return MessagesService.getThread(thread_id)
      .then(messages => commit('SET_THREAD', messages.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  getMessages ({ commit }, thread_id) {
    return MessagesService.getMessages(thread_id)
      .then(messages => commit('SET_MESSAGES', messages.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  sendBid ({ commit }, data) {
    return MessagesService.sendBid(data)
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  appendBid ({ commit }, bid) {
    commit('APPEND_THREAD_BID', bid)
  },
  setThreadStatus ({ commit }, thread) {
    return MessagesService.setThreadStatus(thread)
      .then(messages => commit('SET_THREAD', messages.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  updateThreadProduct ({ commit }, product) {
    commit('UPDATE_THREAD_PRODUCT', product)
  }
}
