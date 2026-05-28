import { BaseService } from './base.service'
import { ErrorWrapper, ResponseWrapper } from './util'

export class NotificationsService extends BaseService {
  static get entity () {
    return 'notifications'
  }

  static async getNotifications () {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async deleteNotification (id) {
    try {
      const response = await this.request({ auth: true }).delete(`${this.entity}/${id}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }
}
