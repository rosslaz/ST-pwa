<template>
  <div>
    <v-card
        class="mx-auto mb-2"
        max-width="374"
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
        <v-card-subtitle><strong>Company:</strong> {{ product.vendor.name }}</v-card-subtitle>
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

        <v-card-actions v-if="!$currentUser.super_admin">
        <!-- <v-btn
            color="success"
            v-show="!isMyProduct"
            @click="sendMessage"
        >
            Bid Now
        </v-btn> -->
        <v-btn
            color="success"
            v-show="isMyProduct"
            @click="$router.push({ name: 'products.edit', params: { id: $route.params.id } })"
        >
            Edit Item
        </v-btn>
        <v-btn
            color="error"
            v-show="isMyProduct"
            @click="dialog = true"
        >
            Delete Item
        </v-btn>
        </v-card-actions>
        <v-card-actions v-if="$currentUser.super_admin ">
        <v-card-subtitle>Status: </v-card-subtitle>
        <v-btn
            color="primary"
            :disabled="product.status === 'approved'"
            @click="approveProduct"
        >
            Approve
        </v-btn>
        <v-btn
            color="error"
            :disabled="product.status === 'disapproved'"
            @click="disapproveProduct"
        >
            Disapprove
        </v-btn>
        </v-card-actions>
    </v-card>

    <v-card v-if="isMyProduct" class="mx-auto" max-width="374">
      <v-card-title>Send To Groups</v-card-title>
      <v-card-text>
        <v-list
          subheader
          two-line
        >
          <v-list-item
            v-for="group in groups"
            :key="group.id"
          >

            <v-list-item-content>
              <v-list-item-title v-text="group.name"></v-list-item-title>

              <v-list-item-subtitle v-text="group.contacts.length + ' contacts'"></v-list-item-subtitle>
            </v-list-item-content>
            <v-list-item-action>
              <v-col><v-btn color="blue" :loading="group.inviting"  @click="sendToGroup(group)">Send</v-btn></v-col>
            </v-list-item-action>
          </v-list-item>
          <v-list-item v-if="groups.length === 0">
            <v-list-item-content>
              <v-list-item-title v-text="'You do not have any contact groups.'"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card-text>
      <v-card-title>Send Individually</v-card-title>
      <v-card-text>
        <v-autocomplete
          v-model="recipients"
          :disabled="isUpdating"
          :items="items"
          filled
          chips
          color="blue-grey lighten-2"
          label="Select"
          item-text="Description"
          item-value="id"
          multiple
        >
          <template v-slot:selection="data">
            <v-chip
              v-bind="data.attrs"
              :input-value="data.selected"
              close
              @click="data.select"
              @click:close="remove(data.item)"
            >
              <v-avatar left>
                <v-img :src="data.item.avatar.url"></v-img>
              </v-avatar>
              {{ data.item.first_name }} {{ data.item.last_name }}
            </v-chip>
          </template>
          <template v-slot:item="data">
            <template v-if="typeof data.item !== 'object'">
              <v-list-item-content v-text="data.item"></v-list-item-content>
            </template>
            <template v-else>
              <v-list-item-avatar>
                <img :src="data.item.avatar.url">
              </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title v-html="(data.item.first_name + ' ' + data.item.last_name)"></v-list-item-title>
                <v-list-item-subtitle v-html="data.item.vendors[0].name"></v-list-item-subtitle>
              </v-list-item-content>
            </template>
          </template>
        </v-autocomplete>
        <div class="d-flex flex-row-reverse"><v-btn color="green" :loading="inviting" v-if="recipients.length" @click="sendInvite">Send Invite</v-btn></div>
      </v-card-text>
      <v-card-title>Sharable Address</v-card-title>
      <v-card-text class="mb-8">
        https://scrptrdr.com{{ $route.fullPath }}
        <v-btn small color="primary" v-clipboard:copy="'https://scrptrdr.com' + $route.fullPath">Copy</v-btn>
      </v-card-text>
    </v-card>

    <v-dialog
      v-model="dialog"
      max-width="290"
    >
      <v-card>
        <v-card-title class="text-h5">
          Confirm Action
        </v-card-title>

        <v-card-text>
          You are about to delete an item. This action is irreversible. Do you want to continue?
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

           <v-btn
            color="success"
            text
            @click="deleteItem"
          >
            Agree
          </v-btn>
          <v-btn
            text
            @click="dialog = false"
          >
            Disagree
          </v-btn>

        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ProductsService } from '../../services/products.service'
import PhotoGrid from '../../components/photos/PhotoGrid.vue'
import { API_URL } from '../../.env'
import { BaseService } from '../../services/base.service'

export default {
  name: 'Product',

  components: {
    PhotoGrid
  },
  mounted () {
    ProductsService.getProduct(this.$route.params.id)
      .then(response => {
        this.product = response.data
        window.Echo.channel('Product' + '.' + this.product.id)
          .listen('.App\\Events\\ProductIsSold', (e) => {
            this.product = e.product
          })
      })
  },
  destroyed () {
    window.Echo.leave('Product' + '.' + this.product.id)
  },
  computed: {
    groups () {
      return this.$currentUser.groups
    },
    friends () {
      return this.$currentUser.friends
    },
    isMyProduct () {
      return this.product.vendor_id === this.$currentVendor.id
    },
    items () {
      return this.friends.map(entry => {
        const Description = entry.first_name + ' ' + entry.last_name
        return Object.assign({}, entry, { Description })
      })
    }
  },
  watch: {
    isUpdating (val) {
      if (val) {
        setTimeout(() => (this.isUpdating = false), 3000)
      }
    }
  },
  data () {
    return {
      recipients: [],
      isUpdating: false,
      inviting: false,
      product: {
        name: '',
        description: '',
        photos: [],
        vendor: {
          name: ''
        },
        shipping: []
      },
      dialog: false
    }
  },
  methods: {
    sendMessage () {
      this.$router.push({ name: 'messaging.new_thread', params: { id: this.product.id } })
    },
    deleteItem () {
      ProductsService.deleteProduct(this.$route.params.id)
        .then(response => {
          this.$store.dispatch('user/getCurrent')
          this.$router.push({ name: 'dashboard' })
        })
    },
    approveProduct () {
      ProductsService.setStatus(this.$route.params.id, 'approved')
        .then(() => {
          this.product.status = 'approved'
        })
    },
    disapproveProduct () {
      ProductsService.setStatus(this.$route.params.id, 'disapproved')
        .then(() => {
          this.product.status = 'disapproved'
        })
    },
    sendToGroup (group) {
      group.inviting = true
      const recipient_ids = group.contacts.map(contact => contact.id)
      BaseService.request({ auth: true }).post(`${API_URL}/api/messages`, { product_id: this.product.id, user_ids: recipient_ids })
        .then(res => {
          this.$router.push({ name: 'messaging.product', params: { id: res.data.product_id } })
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (group.inviting = false))
      setTimeout(() => {
        this.inviting = false
      }, 3000)
    },
    sendInvite () {
      this.inviting = true
      BaseService.request({ auth: true }).post(`${API_URL}/api/messages`, { product_id: this.product.id, user_ids: this.recipients })
        .then(res => {
          this.$router.push({ name: 'messaging.product', params: { id: res.data.product_id } })
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (this.inviting = false))
      setTimeout(() => {
        this.inviting = false
        this.recipients = []
      }, 3000)
    }
    
  }
}
</script>
<style>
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
