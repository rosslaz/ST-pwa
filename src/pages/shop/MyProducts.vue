<template>
  <div class="pa-4">
    <v-row dense>
      <v-col v-for="(product, index) in getMyProducts" :cols="12" :lg="3" :md="6" :sm="12" :key="index">
        <product :product="product"></product>
      </v-col>
    </v-row>
    <v-list v-if="getMyProducts.length == 0" class="overflow-y-auto">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any product yet.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <v-btn
      class="mx-2"
      fab
      dark
      fixed
      bottom
      right
      color="success"
      @click="$router.push({ name: 'products.new' })"
    >
      <v-icon dark>
        mdi-plus
      </v-icon>
    </v-btn>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Product from '../../components/Product.vue'
export default {
  name: 'MyProducts',

  components: {
    Product
  },
  mounted () {
    this.loadProducts()
  },
  computed: {
    ...mapGetters('products', [
      'newProduct',
      'getMyProducts'
    ])
  },
  watch: {

  },
  data () {
    return {

    }
  },
  methods: {
    async loadProducts () {
      await this.$store.dispatch('products/getVendorProducts', this.$route.params.id)
    }
  }
}
</script>
<style scoped>

</style>
