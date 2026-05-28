<template>
  <div>
    <v-card
        class="mx-auto"
        max-width="374"
        v-if="product"
    >
      <v-badge
        v-if="product.is_sold"
        :size="50"
        color="error"
        inline
        class="sold-ribbon"
      >
        <div slot="badge"> Sold <br> {{ product.sold_at | moment('from') }}</div>

      </v-badge>
        <photo-grid v-if="product.photos && product.photos.length" :photos="product.photos"></photo-grid>
        <v-card-subtitle ><strong>Company:</strong> {{ product.vendor.name }}</v-card-subtitle>
        <v-divider class="mx-4"></v-divider>

        <v-card-subtitle><strong>Material:</strong>
        <ul>
          <li v-for="category in product.categories" :key="category.id">{{ category.breadcrumbs }}</li>
        </ul>
        </v-card-subtitle>

        <v-card-subtitle><strong>Packaging:</strong>
          <ul>
            <li v-for="(pack, idx) in product.packaging" :key="idx">{{ pack }}</li>
          </ul>
        </v-card-subtitle>

        <v-card-text class="py-1">
          <div><strong>Number of loads:</strong> {{ product.number_of_loads }}</div>
          <div><strong>Weight per load (lbs):</strong> {{ product.load_weight_lbs }}</div>
        </v-card-text>

        <template v-if="product.shipping.includes('Domestic')">

          <v-card-text class="py-1">
            <div><strong>From (Domestic):</strong>
              <span center v-if="product.seller_pays_shipping && product.seller_pays_shipping.includes('Domestic')" class="py-1">
                &nbsp;*<i><u>Paid by Seller</u></i>
              </span>
              <template v-else>
                {{ product.shipping_truck_from_city }}, {{ product.shipping_truck_from_state }}
              </template>
            </div>
            <div><strong>Delivery (Domestic):</strong> {{ product.shipping_truck_size }}
              <span center v-if="product.seller_pays_shipping && product.seller_pays_shipping.includes('Domestic')" class="py-1">
                &nbsp;*<i><u>Paid by Seller</u></i>
              </span>
            </div>
          </v-card-text>
          
        </template>

        <template v-if="product.shipping.includes('Export')">

          <v-card-text class="py-1">
            <div>
              <strong>Export:</strong>
              <span center v-if="product.seller_pays_shipping && product.seller_pays_shipping.includes('Export')" class="py-1">
                &nbsp;*<i><u>Paid by Seller</u></i>
              </span>
              <template v-else>
                {{ product.shipping_container_size }} from  {{ product.shipping_port }}
              </template>
            </div>
          </v-card-text>
        </template>

        <template v-if="product.notes">
          <v-card-text class="py-1">
            <div><strong>Notes:</strong> <p>{{ product.notes }}</p></div>
          </v-card-text>
        </template>
    </v-card>
    <v-card :elevation="0" class="px-2 mt-3">
      <v-list v-for="(message, index) in getMessages" :key="index">
        <v-list-item>
          <v-list-item-avatar v-if="message.user" size="60">
            <v-img large :src="message.user | getAvatar"></v-img>
          </v-list-item-avatar>

          <v-list-item-content>
            <v-list-item-title v-if="message.bid" v-html="$options.filters.toCurrency(message.bid)"></v-list-item-title>
            <v-list-item-subtitle v-if="index === 0 && isMyProduct" v-html="'You have invited ' + $options.filters.listNames(getThread.participants) + ' to bid on this product.'"></v-list-item-subtitle>
            <v-list-item-subtitle v-else-if="index === 0 && !isMyProduct && getThread.creator" v-html="'Your friend ' + getThread.creator.first_name + ' ' + getThread.creator.last_name + ' invited you to bid on this product.'"></v-list-item-subtitle>
            <template v-else>
              <v-list-item-subtitle v-if="message.body" v-html="'<span class=\'text--primary\'>' + $options.filters.fromName(message.user, $currentUser) + '</span> &mdash; ' + message.body"></v-list-item-subtitle>
            </template>
            <v-list-item-subtitle>{{ message.created_at | moment('from') }}</v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>
        <v-divider :key="'divider-' + index"></v-divider>
      </v-list>
      <v-card-actions v-if="getThread && getThread.current_bid > 0 && !product.is_sold && hasBidFromContact">
        <v-btn :loading="accepting" color="primary" class="px-2 mt-3" @click="acceptBid(lastBidFromContact.bid)">Accept Bid - {{ $options.filters.toCurrency(lastBidFromContact.bid) }}</v-btn>
      </v-card-actions>

      <template v-if="getMessages.length > 0 && getThread && product.is_sold && product.sold_to">
        <v-card-text v-if="isMyProduct">
          <div><strong>Transaction has been completed for {{ $options.filters.toCurrency(product.selling_price) }}, please email {{ contact.first_name }} {{ contact.last_name }} from {{ contact.vendor }} at {{ contact.email }}</strong></div>
        </v-card-text>
        <template v-else>
          <v-card-text v-if="product.sold_to.id === $currentUser.id">
            <div><strong>Transaction has been completed for {{ $options.filters.toCurrency(product.selling_price) }}, please email {{ contact.first_name }} {{ contact.last_name }} from {{ contact.vendor }} at {{ contact.email }}</strong></div>
          </v-card-text>
          <v-card-text v-else>
            <div><strong>This product has been sold to another buyer.</strong></div>
          </v-card-text>
        </template>
      </template>
      <v-row
        v-if="product && !product.sold_to"
        class="py-4 px-2"
      >
        <v-col cols="12" lg="8">
          <v-text-field
            hide-details
            v-model="body"
            outlined
            label="Additional Message"
          >
          </v-text-field>
        </v-col>
        <v-col cols="12" lg="4">
          <v-text-field
            type="number"
            inputmode="decimal"
            hide-details
            v-model="counter_bid"
            outlined
            :label="counterBidLabel"
            v-if="getThread && getThread.status === 'open'"
          >
            <template v-slot:append-outer>
              <v-btn :loading="sending" class="pa-7" @click="send">
                <v-icon
                  :size="45"
                  color="primary"
                >
                  mdi-send-circle-outline
                </v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>

      </v-row>
    </v-card>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import PhotoGrid from '../../components/photos/PhotoGrid.vue'
export default {
  name: 'Convesation',

  components: {
    PhotoGrid
  },
  mounted () {
    const v = this
    this.$store.dispatch('messages/getThread', this.$route.params.id)
      .then(() => {
        window.Echo.channel('Product' + '.' + v.product.id)
          .listen('.App\\Events\\ProductIsSold', (e) => {
            v.$store.dispatch('messages/updateThreadProduct', e.product)
          })
      })
    this.loadConversation()
  },
  destroyed () {
    window.Echo.leave('Product' + '.' + this.product.id)
  },
  computed: {
    ...mapGetters('messages', [
      'getMessages',
      'getThread'
    ]),
    counterBidLabel () {
      return (this.getThread.current_bid) ? 'Your Counter Bid' : 'Your Bid'
    },
    contact () {
      const message = this.getMessages.find(message => message.user.id !== this.$currentUser.id)
      if (message) return message.user
      return false
    },
    product () {
      if (this.getThread) return this.getThread.product
      return null
    },
    isMyProduct () {
      if (!this.product) return false
      return this.product.vendor_id === this.$currentVendor.id
    },
    lastMessage () {
      if (this.getMessages.length > 0) return this.getMessages.at(-1)
      return null
    },
    buyer () {
      return this.isMyProduct ? this.contact : this.$currentUser
    },
    lastBidFromContact () {
      return this.getMessages.findLast(message => (message.user.id !== this.$currentUser.id && message.bid))
    },
    hasBidFromContact () {
      return typeof this.lastBidFromContact !== 'undefined'
    }
  },
  watch: {

  },
  data () {
    return {
      body: '',
      counter_bid: '',
      sending: false,
      accepting: false
    }
  },
  methods: {
    async loadConversation () {
      await this.$store.dispatch('messages/getMessages', this.$route.params.id)
        .then(() => {
          this.$store.dispatch('messages/getThreads')
            .then(() => {
              this.$vuetify.goTo(document.body.scrollHeight)
            })
        })
    },
    async send () {
      // console.log(this.reply)
      this.sending = true
      await this.$store.dispatch('messages/sendBid', { thread_id: this.$route.params.id, bid: this.counter_bid, body: this.body })
        .then(() => {
          this.counter_bid = ''
          this.body = ''
        })
        .finally(() => { this.sending = false })
    },
    async acceptBid (price) {
      this.accepting = true

      this.$store.dispatch('products/markAsSold', { product_id: this.product.id, sold_to: this.buyer.id, bid: price })
        .then(() => {
          this.$store.dispatch('messages/getThread', this.$route.params.id)
        })
        .finally(() => { this.accepting = false })
    }
  }
}
</script>
<style>
.v-text-field--outlined .v-input__prepend-outer, .v-text-field--outlined .v-input__append-outer {
  margin-top:0
}
.v-card{
    overflow:hidden;
}
.sold-ribbon.v-badge {
    position:absolute;
    right:-48px;
    top: 12px;
}

.sold-ribbon span.v-badge__wrapper span {
    font-size: 12px;
    height: 33px;
    width: 150px;
    transform: rotate(45deg);
}
</style>
