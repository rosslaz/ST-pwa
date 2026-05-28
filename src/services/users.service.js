import { BaseService } from './base.service'
import { ErrorWrapper, ResponseWrapper } from './util'

export class UsersService extends BaseService {
  static get entity () {
    return 'users'
  }

  static async getCurrent () {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/current`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async updateProfile (user) {
    try {
      const response = await this.request({ auth: true }).patch(`${this.entity}/${user.id}`, user)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async updateAvatar (blob) {
    const formData = new FormData()
    formData.append('avatar', blob)
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/updateAvatar`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async updateFcmToken (token) {
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/updateFirebaseToken`, { fcmToken: token })
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async setLocation (geodata) {
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/setLocation`, { coordinates: geodata })
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async toggleSaveSearch (search) {
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/toggleSaveSearch`, { search_term: search })
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }
}
