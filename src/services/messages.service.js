import { BaseService } from './base.service'
import { ErrorWrapper, ResponseWrapper } from './util'

export class MessagesService extends BaseService {
  static get entity () {
    return 'messages'
  }

  static async getThreads () {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getThread (thread_id) {
    try {
      const response = await this.request({ auth: true }).get('threads/' + thread_id)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async newThread (thread) {
    try {
      const formData = new FormData()
      formData.append('vendor_id', thread.product.vendor_id)
      formData.append('product_id', thread.product.id)
      formData.append('bid', thread.bid)
      formData.append('bidder_city', thread.shipping_city)

      const response = await this.request({ auth: true }).post(`${this.entity}/`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getMessages (thread_id) {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/${thread_id}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async sendBid (data) {
    try {
      const formData = new FormData()
      formData.append('bid', data.bid)
      formData.append('body', data.body)
      const response = await this.request({ auth: true }).post(`${this.entity}/${data.thread_id}?_method=PUT`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async setThreadStatus (data) {
    try {
      const formData = new FormData()
      formData.append('status', data.status)
      const response = await this.request({ auth: true }).post('threads/' + data.thread_id + '?_method=PUT', formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }
}
