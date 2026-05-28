import { BaseService } from './base.service'
import { ErrorWrapper, ResponseWrapper } from './util'

export class ProductsService extends BaseService {
  static get entity () {
    return 'products'
  }

  static async getProduct (id) {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/${id}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getProducts (search) {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/?search=${search}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getVendorProducts (vendor_id) {
    try {
      const response = await this.request({ auth: true }).get(`/vendor/${vendor_id}/products`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async markAsSold (data) {
    try {
      const formData = new FormData()
      formData.append('sold_to', data.sold_to)
      formData.append('bid', data.bid)
      const response = await this.request({ auth: true }).post(`/products/${data.product_id}?_method=PUT`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getPendingProducts () {
    try {
      const response = await this.request({ auth: true }).get(`${this.entity}/?pending_products=true`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async setStatus (id, status) {
    try {
      const formData = new FormData()
      formData.append('status', status)
      const response = await this.request({ auth: true }).post(`${this.entity}/${id}?_method=PATCH`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async newProduct (product) {
    try {
      const response = await this.request({ auth: true }).post(`${this.entity}/`, product)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async newPhoto (formData) {
    try {
      const response = await this.request({ auth: true }).post('photos/', formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async getCategories () {
    try {
      const response = await this.request({ auth: true }).get('categories')
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async deleteProduct (id) {
    try {
      const response = await this.request({ auth: true }).delete(`${this.entity}/${id}`)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }

  static async updateProduct (product) {
    try {
      const formData = new FormData()

      product.packaging.forEach(packaging => {
        formData.append('packaging[]', packaging)
      })

      product.shipping.forEach(shipping => {
        formData.append('shipping[]', shipping)
      })

      if (product.seller_pays_shipping) {
        product.seller_pays_shipping.forEach(seller_pays_shipping => {
          formData.append('seller_pays_shipping[]', seller_pays_shipping)
        })
      }

      formData.append('shipping_port', product.shipping_port)
      formData.append('shipping_container_size', product.shipping_container_size)
      formData.append('shipping_truck_from_city', product.shipping_truck_from_city)
      formData.append('shipping_truck_from_state', product.shipping_truck_from_state)
      formData.append('shipping_truck_size', product.shipping_truck_size)
      formData.append('number_of_loads', product.number_of_loads)
      formData.append('load_weight_lbs', product.load_weight_lbs)
      formData.append('notes', product.notes)
      product.categories.forEach(category => {
        formData.append('categories[]', category.id)
      })
      product.photos.forEach(photo => {
        if (photo.file) formData.append('photos[]', photo.file)
      })
      product.deleted_photos.forEach(photo_id => {
        formData.append('deleted_photos[]', photo_id)
      })
      const response = await this.request({ auth: true }).post(`${this.entity}/${product.id}?_method=PATCH`, formData)
      return new ResponseWrapper(response, response.data)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText
      throw new ErrorWrapper(error, message)
    }
  }
}
