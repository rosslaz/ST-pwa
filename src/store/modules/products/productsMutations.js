export default {
  //
  NEW_PRODUCT_SUCCESS (state, product) {
    state.new_product.photos.length = 0
    state.my_products.unshift(product)
    state.products.unshift(product)
  },
  NEW_PRODUCT_STATUS (state, status) {
    state.new_product.status = status
  },
  SET_MY_PRODUCTS_FEED (state, products) {
    state.my_products = products
  },
  SET_PRODUCTS_FEED (state, products) {
    state.products = products
  },
  SET_SEARCH_TERM (state, search) {
    state.search = search
  }
}
