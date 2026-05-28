import { ProductsService } from '@/services/products.service'
export default {
  //
  getProducts ({ commit, state }) {
    return ProductsService.getProducts(state.search)
      .then(products => commit('SET_PRODUCTS_FEED', products.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  getVendorProducts ({ commit }, vendor_id) {
    return ProductsService.getVendorProducts(vendor_id)
      .then(products => commit('SET_MY_PRODUCTS_FEED', products.data))
      .catch(error => commit('toast/NEW', { type: 'error', message: error.message }, { root: true }))
  },
  markAsSold ({ commit }, data) {
    return ProductsService.markAsSold(data)
  }
}
