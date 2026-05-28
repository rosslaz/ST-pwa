<template>
  <div>
    <v-row dense>
      <v-col v-for="(product, index) in products" :cols="auto" :lg="2" :key="index">
        <product :product="product"></product>
      </v-col>
    </v-row>
    <v-list v-if="products.length == 0" class="overflow-y-auto">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any pending products at the moment.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
  </div>
</template>

<script>
import Product from '../../components/Product.vue'
import { ProductsService } from '../../services/products.service'
export default {
  name: 'PendingProducts',

  components: {
    Product
  },
  mounted () {
    this.loadProducts()
  },
  computed: {

  },
  watch: {

  },
  data () {
    return {
      products: []
    }
  },
  methods: {
    async loadProducts () {
      ProductsService.getPendingProducts()
        .then((response) => {
          this.products = response.data
        })
    }
  }
}
</script>
<style scoped>

</style>
