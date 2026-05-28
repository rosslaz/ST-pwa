<template>
  <v-card :elevation="0" class="px-2 mt-3">
      <p class="font-weight-regular mb-4">
        Material:
      </p>
      <treeselect
        v-model="product.categories"
        :multiple="true"
        :options="entries"
        :disable-branch-nodes="true"
        :show-count="true"
        placeholder="Item Category"
        value-format="object"
      >
        <div slot="value-label" slot-scope="{ node }">{{ node.raw.breadcrumbs }}</div>
      </treeselect>

      <p class="font-weight-regular mb-0 mt-4">
        Packaging:
      </p>
      <v-checkbox
        dense
        v-model="product.packaging"
        :label="option"
        :value="option"
        multiple
        v-for="(option, indx) in packaging_options"
        :key="indx"
        hide-details
      ></v-checkbox>
      <div class="mb-2">&nbsp;</div>

      <v-text-field
        class="mb-2"
        dense
        v-model="product.number_of_loads"
        hide-details="auto"
        outlined
        type="text"
        label="Number of Loads"
      ></v-text-field>
      <v-text-field
        class="mb-2"
        dense
        v-model="product.load_weight_lbs"
        hide-details="auto"
        outlined
        type="text"
        label="Weight per load (lbs)"
      ></v-text-field>

      <p class="font-weight-regular mb-0 mt-4">
            Shipping:
          </p>
          <v-sheet
            :color="product.shipping.includes('Domestic') ? 'grey darken-3' : ''"
            elevation="0"
          >
            <v-checkbox dense hide-details v-model="product.shipping" label="Domestic" value="Domestic" multiple></v-checkbox>
            <div class="pa-4" v-if="product.shipping.includes('Domestic')">
              <v-checkbox dense v-model="product.seller_pays_shipping"
                label="Seller to cover cost of domestic shipping" value="Domestic" multiple></v-checkbox>
              <template v-if="product.shipping.includes('Domestic') && !product.seller_pays_shipping.includes('Domestic')">
                <div class="d-flex justify-start">
                  <v-text-field class="pr-2 mb-2" dense v-model="product.shipping_truck_from_city" hide-details
                    :error-messages="errors" outlined label="From City"></v-text-field>
                  <v-select class="pl-2 mb-2" dense :items="states_options" v-model="product.shipping_truck_from_state" hide-details
                    :error-messages="errors" label="From State" outlined></v-select>

                </div>

                <v-select class="mt-2" dense :items="shipping_truck_options" v-model="product.shipping_truck_size"
                    :error-messages="errors" label="Deliver By" outlined></v-select>

              </template>
            </div>
          </v-sheet>
          <v-sheet
            :color="product.shipping.includes('Export') ? 'grey darken-3' : ''"
            elevation="0"
          >
            <v-checkbox dense hide-details v-model="product.shipping" label="Export" value="Export" multiple></v-checkbox>
            <div class="pa-4" v-if="product.shipping.includes('Export')">
              <v-checkbox dense v-model="product.seller_pays_shipping"
                label="Seller to cover cost of export shipping" value="Export" multiple></v-checkbox>

              <template v-if="product.shipping.includes('Export') && !product.seller_pays_shipping.includes('Export')">
                <v-text-field class="mb-2" dense v-model="product.shipping_port" hide-details="auto" :error-messages="errors"
                    outlined label="Port of Call"></v-text-field>
                <v-select class="mt-2" dense :items="shipping_container_options" v-model="product.shipping_container_size"
                    :error-messages="errors" label="Container Length" outlined></v-select>
              </template>
            </div>
          </v-sheet>

    <v-textarea
      class="mt-4"
      label="Notes"
      v-model="product.notes"
      outlined
    ></v-textarea>

    <template v-for="(photo, index) in product.photos">
      <div class="mx-2 my-2" style="position: relative; float:left" :key="'edit-product-photos-' + index">
        <v-btn
          x-small
          fab
          absolute
          right
          top
          dark
          color="red"
          class="mt-8 mr-n3"
          @click="removePhoto(index)">
          <v-icon>
            mdi-close
          </v-icon>
        </v-btn>
        <v-img :width="500" :height="500" :src="photo.url ? photo.url : photo.src"></v-img>
      </div>
    </template>
    <div style="content: '';  display:block;  clear:both;"></div>
    <input ref="addPhotos" style="display: none" type="file" multiple accept="image/*" @change="addPhotos">
    <v-btn color="success" class="my-2" @click="$refs.addPhotos.click()">
        <v-icon
        left
        dark
        >
        mdi-camera
        </v-icon>
        Add Photos
    </v-btn>
    <v-spacer></v-spacer>
    <v-btn color="success" :loading="saving" class="my-2" @click="updateProductSubmit">
      <v-icon
        left
        dark
        >
        mdi-content-save
        </v-icon>
        Save
    </v-btn>
  </v-card>
</template>

<script>
import { ProductsService } from '../../services/products.service'
import Treeselect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
export default {
  name: 'EditProduct',

  components: {
    Treeselect
  },
  mounted () {
    ProductsService.getCategories()
      .then(res => {
        this.entries = res.data
      })
      .then(() => {
        ProductsService.getProduct(this.$route.params.id)
          .then(response => {
            this.product = response.data
            this.product.deleted_photos = []
          })
      })
      .catch(err => {
        console.log(err)
      })
  },
  computed: {

  },
  watch: {

  },
  data () {
    return {
      saving: false,
      descriptionLimit: 60,
      entries: [],
      isLoading: false,
      search: null,
      product: {
        photos: [],
        categories: [],
        packaging: [],
        seller_pays_shipping: [],
        shipping: [],
        shipping_port: '',
        shipping_container_size: null,
        shipping_truck_from_city: 'Detroit',
        shipping_truck_from_state: 'MI',
        shipping_truck_size: null,
        number_of_loads: null,
        load_weight_lbs: null,
        vendor_id: null
      },
      packaging_options: [
        'Bales',
        'Boxed',
        'Loose',
        'Palletized'
      ],
      shipping_container_options: [
        '20ft',
        '40ft'
      ],
      shipping_truck_options: [
        'Van',
        'Open Top'
      ],
      states_options: [
        'AK',
        'AL',
        'AS',
        'AZ',
        'AR',
        'CA',
        'CO',
        'CT',
        'DE',
        'DC',
        'FM',
        'FL',
        'GA',
        'GU',
        'HI',
        'ID',
        'IL',
        'IN',
        'IA',
        'KS',
        'KY',
        'LA',
        'ME',
        'MH',
        'MD',
        'MA',
        'MI',
        'MN',
        'MS',
        'MO',
        'MT',
        'NE',
        'NV',
        'NH',
        'NJ',
        'NM',
        'NY',
        'NC',
        'ND',
        'MP',
        'OH',
        'OK',
        'OR',
        'PW',
        'PA',
        'PR',
        'RI',
        'SC',
        'SD',
        'TN',
        'TX',
        'UT',
        'VT',
        'VI',
        'VA',
        'WA',
        'WV',
        'WI',
        'WY',
        'AE',
        'AA',
        'AE',
        'AE',
        'AE',
        'AP'
      ]
    }
  },
  methods: {
    getPhoto (photo) {
      if (photo.url) return photo.url
      return photo.src
    },
    addPhotos (e) {
      const images = e.target.files
      Array.from(images).forEach(image => {
        var newimage = {}
        newimage.src = URL.createObjectURL(image)
        newimage.file = image
        this.product.photos.push(newimage)
      })
      this.$refs.addPhotos.value = ''
    },
    removePhoto (index) {
      var deleted_photo = this.product.photos.splice(index, 1)
      this.product.deleted_photos.push(deleted_photo[0].id)
    },
    remove (item) {
      const index = this.product.categories.indexOf(item)
      if (index >= 0) this.product.categories.splice(index, 1)
    },
    updateProductSubmit () {
      this.saving = true
      ProductsService.updateProduct(this.product)
        .then(() => {
          this.$router.back()
        })
        .finally(() => {
          this.saving = false
        })
    }
  }
}
</script>
<style scoped>

</style>
