export default {
  //
  NEW_THREAD_SUCCESS (state, thread) {
    state.threads.unshift(thread)
  },
  NEW_THREAD_STATUS (state, status) {
    state.new_thread.status = status
  },
  SET_MESSAGING_THREADS (state, threads) {
    state.threads = threads
  },
  SET_MESSAGES (state, bids) {
    state.bids = bids
  },
  SET_THREAD (state, thread) {
    state.current_thread = thread
  },
  SET_NEW_THREAD_PRODUCT (state, product) {
    state.new_thread.product = product
  },
  SET_NEW_THREAD_SUBJECT (state, subject) {
    state.new_thread.subject = subject
  },
  SET_NEW_THREAD_MESSAGE (state, message) {
    state.new_thread.message = message
  },
  PREPEND_MESSAGING_THREADS (state, thread) {
    state.threads.unshift(thread)
  },
  APPEND_THREAD_BID (state, bid) {
    state.bids.push(bid)
  },
  UPDATE_THREAD_PRODUCT (state, product) {
    state.current_thread.product = product
  }
}
