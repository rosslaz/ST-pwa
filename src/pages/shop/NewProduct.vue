<template>
  <div>
    <v-card :elevation="0" class="px-2 pt-4">
      <validation-observer ref="observer">
        <v-form ref="form" v-model="valid" class="min-width">
          <p class="font-weight-regular mb-4">
            Material:
          </p>
          <treeselect v-model="form.categories" :multiple="true" :options="entries" :disable-branch-nodes="true"
            :show-count="true" readonly="readonly" placeholder="Item Category" value-format="object">
            <div slot="value-label" slot-scope="{ node }">{{ node.raw.breadcrumbs }}</div>
          </treeselect>

          <validation-provider v-slot="{ errors }" name="Packaging" rules="required">
            <p class="font-weight-regular mb-0 mt-4">
              Packaging:
            </p>
            <v-checkbox dense v-model="form.packaging" :label="option" :value="option" multiple
              v-for="(option, indx) in packaging_options" :key="indx" hide-details :error-messages="errors"></v-checkbox>
            <div class="mb-2">&nbsp;</div>
          </validation-provider>

          <validation-provider v-slot="{ errors }" name="Number of Loads" rules="required">
            <v-text-field type="number" inputmode="decimal" class="mb-2" dense v-model="form.number_of_loads"
              hide-details="auto" outlined :error-messages="errors" label="Number of Loads"></v-text-field>
          </validation-provider>
          <validation-provider v-slot="{ errors }" name="Weight Per Load" rules="required">
            <v-text-field type="number" inputmode="decimal" class="mb-2" dense v-model="form.load_weight_lbs"
              hide-details="auto" :error-messages="errors" outlined label="Weight per load (lbs)"></v-text-field>
          </validation-provider>

          <p class="font-weight-regular mb-0 mt-4">
            Shipping:
          </p>
          <v-sheet
            :color="form.shipping.includes('Domestic') ? 'grey darken-3' : ''"
            elevation="0"
          >
            <v-checkbox dense hide-details v-model="form.shipping" label="Domestic" value="Domestic" multiple></v-checkbox>
            <div class="pa-4" v-if="form.shipping.includes('Domestic')">
              <v-checkbox dense v-model="form.seller_pays_shipping"
                label="Seller to cover cost of domestic shipping" value="Domestic" multiple></v-checkbox>
              <template v-if="form.shipping.includes('Domestic') && !form.seller_pays_shipping.includes('Domestic')">
                <div class="d-flex justify-start">
                  <v-text-field class="pr-2 mb-2" dense v-model="form.shipping_truck_from_city" hide-details
                    :error-messages="errors" outlined label="From City"></v-text-field>
                  <v-select class="pl-2 mb-2" dense :items="states_options" v-model="form.shipping_truck_from_state" hide-details
                    :error-messages="errors" label="From State" outlined></v-select>

                </div>

                <validation-provider v-slot="{ errors }" name="Deliver By" rules="required">
                  <v-select class="mt-2" dense :items="shipping_truck_options" v-model="form.shipping_truck_size"
                    :error-messages="errors" label="Deliver By" outlined></v-select>
                </validation-provider>

              </template>
            </div>
          </v-sheet>
          <v-sheet
            :color="form.shipping.includes('Export') ? 'grey darken-3' : ''"
            elevation="0"
          >
            <v-checkbox dense hide-details v-model="form.shipping" label="Export" value="Export" multiple></v-checkbox>
            <div class="pa-4" v-if="form.shipping.includes('Export')">
              <v-checkbox dense v-model="form.seller_pays_shipping"
                label="Seller to cover cost of export shipping" value="Export" multiple></v-checkbox>

              <template v-if="form.shipping.includes('Export') && !form.seller_pays_shipping.includes('Export')">
                <validation-provider v-slot="{ errors }" name="Port of Call" rules="required">
                  <v-text-field class="mb-2" dense v-model="form.shipping_port" hide-details="auto" :error-messages="errors"
                    outlined label="Port of Call"></v-text-field>
                </validation-provider>
                <validation-provider v-slot="{ errors }" name="Container Length" rules="required">
                  <v-select class="mt-2" dense :items="shipping_container_options" v-model="form.shipping_container_size"
                    :error-messages="errors" label="Container Length" outlined></v-select>
                </validation-provider>

              </template>
            </div>
          </v-sheet>

          <v-textarea class="mt-4" label="Notes" v-model="form.notes" outlined></v-textarea>
          <div class="text-center">
            <vue-upload-multiple-image class="uploader" @upload-success="uploadImageSuccess" @before-remove="beforeRemove"
              :showEdit="false" :showPrimary="false" dragText="Drag n Drop" browseText="or Tap to Select" popupText="Popup"
              dropText="Drop" :maxImage="20"></vue-upload-multiple-image>
          </div>
          <div class="text-right">
            <v-btn :loading="!!uploading" @click="submit" color="success">
              Post
            </v-btn>
          </div>

        </v-form>
      </validation-observer>
      <div>&nbsp;</div>
    </v-card>
    <v-snackbar v-model="error.show" timeout="2000">
      {{ error.message }}
    </v-snackbar>
  </div>
</template>

<script>
import { ProductsService } from '../../services/products.service'
// import { mapGetters } from 'vuex'
import Treeselect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import { required } from 'vee-validate/dist/rules'
import { extend, ValidationObserver, ValidationProvider, setInteractionMode } from 'vee-validate'

import VueUploadMultipleImage from 'vue-upload-multiple-image'
setInteractionMode('custom', context => {
  return { on: ['keyup'] }
})

extend('required', {
  ...required,
  message: '{_field_} can not be empty'
})

export default {
  name: 'NewProduct',

  components: {
    Treeselect,
    ValidationObserver,
    ValidationProvider,
    VueUploadMultipleImage
  },
  mounted () {
    ProductsService.getCategories()
      .then(res => {
        this.entries = res.data
      })
      .catch(err => {
        console.log(err)
      })
    this.form.shipping_truck_from_city = this.$currentUser.export_port_of_call.split(', ')[0]
    this.form.shipping_truck_from_state = this.$currentUser.export_port_of_call.split(', ')[1]
    this.form.shipping_port = this.$currentUser.export_port_of_call
  },
  computed: {

  },
  watch: {

  },
  data () {
    return {
      error: {
        show: false,
        message: ''
      },
      uploading: 0,
      form: {
        photos: [],
        categories: [],
        packaging: [],
        seller_pays_shipping: [],
        shipping: [],
        shipping_port: '',
        shipping_container_size: null,
        shipping_truck_from_city: null,
        shipping_truck_from_state: null,
        shipping_truck_size: null,
        number_of_loads: null,
        load_weight_lbs: null,
        vendor_id: null
      },
      errors: [],
      descriptionLimit: 60,
      valid: false,
      entries: [],
      isLoading: false,
      search: null,
      value: null,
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
    uploadImageSuccess (formData, index, fileList) {
      this.uploading++
      ProductsService.newPhoto(formData)
        .then((res) => {
          this.form.photos.push(res.data)
        })
        .finally(() => {
          this.uploading--
        })
    },
    beforeRemove (index, done, fileList) {
      this.form.photos.splice(index, 1)
      done()
    },
    submit () {
      if (this.form.photos.length >= 3) {
        this.form.vendor_id = this.$currentVendor.id
        ProductsService.newProduct(this.form)
          .then(() => {
            this.$router.replace({ name: 'shop.products', params: { id: this.$currentVendor.id } })
          })
      } else {
        this.error.message = 'You need to upload at least 3 product images.'
        this.error.show = true
      }
    }
  }
}
</script>
<style>
.vue-treeselect__control {
  /* height: 46px; */
  border: 1px solid #888;
  background: initial;
}

.vue-treeselect__placeholder {
  color: #888;
}

.vue-treeselect__placeholder,
.vue-treeselect__single-value {
  /* line-height: 44px; */
}

.vue-treeselect__menu {
  background: #121212;
}

.vue-treeselect__option--highlight {
  background: #8a8a8a;
}

.uploader {
  display: inline-block;
}

.uploader .image-container {
  width: 344px !important;
  height: 344px !important;
}

.uploader .preview-image {
  height: 310px;
}

.uploader .show-img {
  max-width: 344px;
  max-height: 344px;
}

.uploader .image-list-container .image-list-item {
  width: 60px;
  height: 60px;
}

.uploader .image-list-container {
  max-width: 344px;
}

.uploader .image-list-container .image-list-item .show-img {
  max-height: 55px;
  max-width: 55px;
}
</style>
