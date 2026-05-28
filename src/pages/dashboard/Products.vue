<template>
  <div class="pa-4">
    <v-row class="pa-2 ma-0">
      <v-col class="mt-4">
        <v-text-field
          hide-details="auto"
          v-model="search"
          outlined
          label="Search"
          @click:append-outer="loadProducts"
          @change="loadProducts"
          append-outer-icon="mdi-magnify"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row class="ma-0" v-if="search_result">
      <v-col class="mx-4 pa-0 my-0">
        <v-switch
          dense
          v-model="saved_search"
          label="Get notified on this search."
          @change="saveSearch"
        ></v-switch>
      </v-col>
    </v-row>
    <v-row dense>
      <v-col v-for="(product, index) in getProducts" :cols="12" :lg="3" :md="6" :sm="12" :key="index">
        <product :product="product"></product>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Product from '../../components/Product.vue'
import { UsersService } from '../../services/users.service'
export default {
  name: 'Products',

  components: {
    Product
  },
  mounted () {
    this.loadProducts()
  },
  computed: {
    ...mapGetters('products', [
      'newProduct',
      'getProducts'
    ]),
    search: {
      get () {
        return this.$store.state.products.search
      },
      set (search) {
        this.$store.commit('products/SET_SEARCH_TERM', search)
      }
    },
    saved_search: {
      get () {
        return !!this.$currentUser.saved_searches.filter(search => search.search_term === this.search).length
      },
      set (search) {
        UsersService.toggleSaveSearch(this.search)
          .then((user) => {
            this.$store.commit('users/SET_CURRENT_USER', user.data)
          })
      }
    }
  },
  watch: {

  },
  data () {
    return {
      search_result: false
    }
  },
  methods: {
    async loadProducts () {
      await this.$store.dispatch('products/getProducts')
        .then(() => {
          if (this.search !== '') this.search_result = true
          else this.search_result = false
        })
    }
  }
}
</script>
<style scoped>

</style>
