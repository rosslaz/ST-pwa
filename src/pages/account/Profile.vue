<template>
  <div class="d-flex justify-center mb-6 px-2 pt-4">
    <validation-observer
      ref="observer"
      v-slot="{ invalid }"
    >
      <v-form
        ref="form"
        v-model="form.valid"
        :lazy-validation="true"
        class="min-width"
      >
        <v-row justify="center">
          <v-dialog
            v-model="viewCropper"
            fullscreen
            hide-overlay
            transition="dialog-bottom-transition"
          >
            <template v-slot:activator="{ on, attrs }">
              <v-avatar
                :size="128" @click="selectImage"
                v-bind="attrs"
                v-on="on"
                class="mt-8 mb-10"
              >
                <img :src="avatar" >
              </v-avatar>
            </template>
            <v-card>
              <v-toolbar
                dark
                color="primary"
              >
                <v-btn
                  icon
                  dark
                  @click="viewCropper = false"
                >
                  <v-icon>mdi-close</v-icon>
                </v-btn>
                <v-toolbar-title>Profile Photo</v-toolbar-title>
                <v-spacer></v-spacer>
                <v-toolbar-items>
                  <v-btn
                    dark
                    text
                    @click="doneCropping"
                  >
                    Save
                  </v-btn>
                </v-toolbar-items>
              </v-toolbar>
              <croppa
                v-model="cropper"
                accept="image/*"
                :width="384"
                :height="384"
                :show-loading="true"
                @loading-end="imageLoaded"
                :prevent-white-space="true"
                :zoom-speed="1"
              ></croppa>
            </v-card>
          </v-dialog>
        </v-row>
        <validation-provider
          v-slot="{ errors }"
          name="First Name"
          rules="required|min:2|max:15"
        >
          <v-text-field
            v-model="user.first_name"
            label="First Name"
            :error-messages="errors"
            outlined
            class=""
          ></v-text-field>
        </validation-provider>

        <validation-provider
          v-slot="{ errors }"
          name="Last Name"
          rules="required|min:2|max:15"
        >
          <v-text-field
            v-model="user.last_name"
            label="Last Name"
            :error-messages="errors"
            outlined
            class=""
          ></v-text-field>
        </validation-provider>
        <p class="mb-2">Domestic Shipping: </p>
        <v-row>
          <v-col>
            <v-text-field
              v-model="user.domestic_shipping_city"
              label="City"
              :error-messages="errors"
              outlined
              class=""
            ></v-text-field>
          </v-col>
          <v-col>
            <v-text-field
              v-model="user.domestic_shipping_state"
              label="State"
              :error-messages="errors"
              outlined
              class=""
            ></v-text-field>
          </v-col>
        </v-row>
        <p class="mb-2">Export Shipping: </p>
        <v-select
              v-model="user.export_port_of_call"
              label="Port of Call"
              :error-messages="errors"
              :items="port_of_call_options"
              outlined
              class=""
            ></v-select>

        <p class="mb-0">Preferred Contact Method: </p>
        <v-row class="mb-4">
          <v-col>
            <v-checkbox
              v-model="user.contact_sms"
              label="Text"
              :value="1"
              :false-value="0"
              hide-details
            ></v-checkbox>
          </v-col>
          <v-col>
            <v-checkbox
              v-model="user.contact_email"
              label="Email"
              :value="1"
              :false-value="0"
              hide-details
            ></v-checkbox>
          </v-col>
        </v-row>
        <p>I am interested in selling or buying...</p>
        <v-simple-table>
          <template v-slot:default>
            <thead>
              <tr>
                <th class="text-left">
                  Buy
                </th>
                <th class="text-left">
                  Material
                </th>
                <th>Sell</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="material in materials" :key="material.id">
                <td><v-checkbox v-model="interestedIn.find(elem => elem.category_id === material.id).buying"></v-checkbox></td>
                <td>{{ material.name }}</td>
                <td><v-checkbox v-model="interestedIn.find(elem => elem.category_id === material.id).selling"></v-checkbox></td>
              </tr>
            </tbody>
          </template>
        </v-simple-table>
        <v-row class="ma-2" justify="center">
          <v-btn
            class=""
            :loading="updating"
            :disabled="updating || invalid"
            color="primary"
            @click="updateProfile"
          >
            {{ submitLabel }}
          </v-btn>
        </v-row>
      </v-form>
    </validation-observer>

  </div>
</template>
<style scoped>
.min-width {
  min-width: 354px;
}
</style>
<script>
import exifr from 'exifr'
import axios from 'axios'
import { API_URL } from '../../.env'
import { required, max, min } from 'vee-validate/dist/rules'
import { extend, ValidationObserver, ValidationProvider, setInteractionMode } from 'vee-validate'
setInteractionMode('custom', context => {
  return { on: ['keyup'] }
})

extend('required', {
  ...required,
  message: '{_field_} can not be empty'
})

extend('min', {
  ...min,
  message: '{_field_} may not be less than {length} characters'
})

extend('max', {
  ...max,
  message: '{_field_} may not be greater than {length} characters'
})

export default {
  name: 'AccountProfile',

  components: {
    ValidationProvider,
    ValidationObserver
  },
  mounted () {
    this.user = JSON.parse(JSON.stringify(this.$currentUser))
    axios.get(`${API_URL}/api/categories/toplevel`)
      .then(response => {
        this.materials = response.data
        // this.materials.forEach(material => {
        //   this.interested_in.push({
        //     category_id: material.id,
        //     buying: false,
        //     selling: false
        //   })
        // })
      })
  },
  watch: {
    modal: function (newVal, oldVal) {
      if (newVal === true && oldVal === false) setTimeout(() => (this.activePicker = 'YEAR'))
    }
  },
  computed: {
    interestedIn () {
      this.materials.forEach(material => {
        if (!this.user.interested_in.find(elem => elem.category_id === material.id)) this.user.interested_in.push({ category_id: material.id, buying: false, selling: false })
      })
      return this.user.interested_in
    },
    submitLabel () {
      if (this.newAccount) return 'Continue'
      else return 'Update'
    },
    updating () {
      return this.$store.state.user.updating
    },
    hasAvatar () {
      if (this.newAvatar.src) return true
      else if (this.$currentUser.avatar) return true
      return false
    },
    avatar () {
      if (this.newAvatar.src) return this.newAvatar.src
      else if (this.$currentUser.avatar) return this.$currentUser.avatar.url
      return 'https://ui-avatars.com/api/?name=' + this.user.display_name + '&color=7F9CF5&background=EBF4FF&size=360'
    },
    newAccount () {
      return this.$route.params.newAccount === true
    }
  },
  data () {
    return {
      port_of_call_options: [
        '',
        'Atlanta, GA',
        'Baltimore, MD',
        'Boston, MA',
        'Charleston, SC',
        'Chicago, IL',
        'Cincinnati, OH',
        'Cleveland, OH',
        'Columbus, OH',
        'Dallas, TX',
        'Denver, CO',
        'Detroit, MI',
        'El Paso, TX',
        'Indianapolis, IN',
        'Jacksonville, FL',
        'Kansas City, MO',
        'Long Beach, CA',
        'Louisville, KY',
        'Memphis, TN',
        'Miami, FL',
        'Minneapolis, MN',
        'Mobile, AL',
        'Montreal, Canada',
        'Nashville, TN',
        'New Orleans, LA',
        'New York, NY',
        'Norfolk, VA',
        'Oakland, CA',
        'Phoenix, AZ',
        'Pittsburgh, PA',
        'Portland, OR',
        'Salt Lake City, UT',
        'San Antonio, TX',
        'Savannah, GA',
        'Seattle, WA',
        'St. Louis, MO',
        'Toronto, Canada',
        'Vancouver, BC'
      ],
      materials: [],
      activePicker: null,
      modal: false,
      form: {
        valid: true,
        rules: {
          required: value => !!value || 'Required.',
          display_name: value => (value && value.replaceAll(' ', '').length >= 5) || 'Too short.',
          name: value => (value && value.replaceAll(' ', '').length > 2) || 'Too short.'
        }
      },
      date: null,
      viewCropper: false,
      newAvatar: {
        src: null,
        metadata: null
      },
      cropper: null,
      user: {
        avatar: {
          url: ''
        },
        first_name: '',
        last_name: ''
      },
      interested_in: []
    }
  },
  methods: {
    imageLoaded () {
      if (this.cropper.orientation === 6) {
        this.cropper.rotate(-1)
      }
    },
    updateProfile () {
      var data = JSON.parse(JSON.stringify(this.user))
      this.$store.dispatch('user/updateProfile', data).then(() => {
        if (this.newAvatar.src) {
          this.cropper.generateBlob(
            blob => {
              this.$store.dispatch('user/updateAvatar', blob).then(() => {
                this.newAvatar.src = null
              })
            },
            'image/jpeg',
            0.9
          )
        }
      }).then(() => {
        this.$store.dispatch('user/getCurrent').then(() => {
          this.$router.push({ name: 'dashboard' })
        })
      })
    },
    selectImage () {
      this.viewCropper = true
      if (this.newAvatar.src) {
        this.cropper.remove()
        this.cropper.chooseFile()
      }
    },
    async doneCropping () {
      try {
        const { latitude, longitude } = await exifr.gps(this.cropper.chosenFile)
        this.newAvatar.metadata = { lat: latitude, lng: longitude }
      } catch (err) {
        this.newAvatar.metadata = null
      }

      this.viewCropper = false
      this.newAvatar.src = this.cropper.generateDataUrl()
    },
    formatDate (date) {
      if (!date) return null

      const [year, month, day] = date.split('-')
      return `${month}/${day}/${year}`
    }
  }
}
</script>
<style>
.croppa-container svg.icon-remove {
  background: none;
  filter: none;
  top: 6px!important;
  right: 13px!important;
  width: 28px;
  height: 28px;
  border: none;
}
.croppa-container svg.icon-remove path {
    fill: rgba(255,255,255,0.5);
}
</style>
