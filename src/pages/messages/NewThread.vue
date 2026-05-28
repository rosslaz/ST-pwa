<template>
  <v-card :elevation="0" class="px-2 mt-3">
    <v-text-field
      v-model="newThread.bid"
      label="Bid Amount"
      placeholder="Bid Amount"
      outlined
    ></v-text-field>
    <v-text-field
      v-model="newThread.shipping_city"
      label="City for Shipping"
      placeholder="City for Shipping"
      outlined
    ></v-text-field>
  </v-card>
</template>

<script>
import { ProductsService } from '@/services/products.service'
import { mapGetters } from 'vuex'
export default {
  name: 'NewThread',

  components: {

  },
  mounted () {
    ProductsService.getProduct(this.$route.params.id)
      .then(response => {
        this.$store.commit('messages/SET_NEW_THREAD_PRODUCT', response.data)
      })
  },
  computed: {
    ...mapGetters('messages', [
      'newThread'
    ])
  },
  watch: {

  },
  data () {
    return {
    }
  },
  methods: {

  }
}
</script>
<style scoped>

</style>
