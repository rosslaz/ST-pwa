<template>
  <div class="my-4">
    <stripe-checkout ref="checkoutRef" mode="subscription" :pk="publishableKey" :session-id="sessionId"
    @loading="v => loading = v" />
    <v-card
      class="mx-auto"
      max-width="344"
    >
      <v-card-text class="pb-0">
        <div>${{ price }}/user</div>
        <div class="text--primary my-2">
          A quick brown fox jumps over the lazy dog.
        </div>
        <p class="text-h4 text--primary">
          ${{ price * quantity }}/month
        </p>
      </v-card-text>
      <v-card-actions>
        <v-text-field
          label="No. of Users"
          outlined
          class="mx-2"
          type="number"
          v-model="quantity"
          dense
          hide-details
        >

        </v-text-field>
        <v-btn
          :disabled="!quantity || quantity < 1"
          @click="submit"
          variant="text"
          color="green"
        >
          Subscribe
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
import { StripeCheckout } from '@vue-stripe/vue-stripe'
import { API_URL } from '../.env'
import { BaseService } from '../services/base.service'
export default {
  components: {
    StripeCheckout
  },
  computed: {
    price () {
      const quantity = this.lineItems[0].quantity
      const found = this.pricing.find((price) => price.users[0] <= quantity && price.users[1] >= quantity)
      if (found) return found.price
      else return 0
    },
    lineItems () {
      return [{
        price: 'price_1MvlejCTbR8OpRWFSWc2Eojl', // The id of the recurring price you created in your Stripe dashboard
        quantity: parseInt(this.quantity)
      }]
    }
  },
  data () {
    this.publishableKey = 'pk_live_51MED94CTbR8OpRWF3u25Ha4TYmdTgPzl1ZdEJwVPfoOD0iPiMgPlRhjFBq0ea4ZXr3IXgxv2AC3WMi3jPYEYAxP400y7YSRMVc'
    return {
      quantity: 1,
      pricing: [
        { users: [1, 1], price: 250 },
        { users: [2, 3], price: 225 },
        { users: [4, 6], price: 200 },
        { users: [7, 10], price: 175 },
        { users: [10, 999], price: 150 }
      ],
      loading: false,
      sessionId: null
    }
  },
  methods: {
    total () {

    },
    submit () {
      // You will be redirected to Stripe's secure checkout page
      BaseService.request({ auth: true }).post(`${API_URL}/api/checkout-session`, { quantity: this.quantity })
        .then((res) => {
          this.sessionId = res.data.id
          this.$refs.checkoutRef.redirectToCheckout()
        })
    },
    changeQuantity () {
      
    }
  }
}
</script>
