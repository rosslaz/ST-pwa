<template>
  <div>
    <v-card
      :elevation="3"
      class="mx-auto my-3 rounded-0"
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
      <v-subheader @click="viewProduct" class="px-2 pt-2 my-2">
        <div>
        {{ product.created_at | moment("from") }}
        </div>
      </v-subheader>
      <v-img @click="viewProduct" v-if="product.photos && product.photos.length" :src="optimizePhoto(product.photos[0])" :height="300"></v-img>
      <v-card-actions class="text-normal">
          <v-chip v-for="category in product.categories" class="mr-2" :key="product.id + '-cat-' + category.id">{{ category.breadcrumbs }}</v-chip>
      </v-card-actions>
      <v-card-actions v-if="(isMyProduct && product.status !== 'approved') || $currentUser.super_admin" class="text-normal">
          <v-chip color="orange" text-color="white" v-if="product.status === 'pending_approval'" class="mr-2">Pending Approval</v-chip>
          <v-chip color="red" text-color="white" v-else-if="product.status === 'disapproved'" class="mr-2">Disapproved</v-chip>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  name: 'Product',
  components: {

  },
  props: [
    'product'
  ],
  data: () => ({

  }),
  mounted () {
    window.Echo.channel('Product' + '.' + this.product.id)
      .listen('.App\\Events\\ProductIsSold', (e) => {
        this.product = e.product
      })
  },
  destroyed () {
    window.Echo.leave('Product' + '.' + this.product.id)
  },
  computed: {
    isMyProduct () {
      const matches = this.$currentUser.vendors.filter((vendor) => { return vendor.id === this.product.vendor_id })
      return !!matches.length
    }
  },
  methods: {
    optimizePhoto (photo) {
      if (photo.sizes.medium) {
        return photo.sizes.medium.url
      } else {
        return photo.url
      }
    },
    viewProduct () {
      this.$router.push({ name: 'products.view', params: { id: this.product.id } })
    }
  }
}
</script>
<style>
.v-card__actions {
  font-size: 1rem;
  font-weight: 400;
  letter-spacing: 0.0071428571em;
  color: rgba(0,0,0,0.6);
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
