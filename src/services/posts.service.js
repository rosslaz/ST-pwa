import { BaseService } from './base.service'
import { ErrorWrapper, ResponseWrapper } from './util'

export class PostsService extends BaseService {
  static get entity () {
    return 'posts'
  }

  static async getPost (id) {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/${id}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getPosts () {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getPostComments (post_id) {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/${post_id}/comments`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async postComment (post_id, comment) {
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/${post_id}/comments`, { message: comment })
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async newProduct (product) {
    try {
      const formData = new FormData()
      formData.append('message', product.message)
      product.photos.forEach(photo => {
        formData.append('photos[]', photo.file)
      })
      const response = await this.request({ auth: true }).post(`${this.entity}/`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }
}
