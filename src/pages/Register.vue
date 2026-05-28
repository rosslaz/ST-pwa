<template>
  <div>
    <div class="d-flex justify-center ma-6">
      <v-img max-height="150" max-width="150" src="/img/scrap-logov3.png"></v-img>
    </div>
    <div class="d-flex justify-center py-5">
      <validation-observer
        ref="observer"
        v-slot="{ invalid }"
      >
          <v-form
              ref="form"
              v-model="valid"
              class="min-width"
          >
              <validation-provider
                  v-slot="{ errors }"
                  name="Company Name"
                  rules="required|min:2|max:100"
              >
                  <v-text-field
                  v-model="user.company_name"
                  label="Company Name"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>

              <validation-provider
                  v-slot="{ errors }"
                  name="Address"
                  rules="required|min:2|max:100"
              >
                  <v-text-field
                  v-model="user.company_address"
                  label="Address"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
          
              <validation-provider
                  v-slot="{ errors }"
                  name="City"
                  rules="required|min:2|max:15"
              >
                  <v-text-field
                  v-model="user.company_city"
                  label="City"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
              
              <validation-provider
                  v-slot="{ errors }"
                  name="State"
                  rules="required|min:2|max:15"
              >
                  <v-text-field
                  v-model="user.company_state"
                  label="State"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
              
              <validation-provider
                  v-slot="{ errors }"
                  name="Zip"
                  rules="required|min:2|max:15"
              >
                  <v-text-field
                  v-model="user.company_zip"
                  label="Zip"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>

              <validation-provider
                  v-slot="{ errors }"
                  name="Email"
                  rules="required|email"
                  vid="email"
              >
                  <v-text-field
                  v-model="user.email"
                  label="Email"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
              <validation-provider
                  v-slot="{ errors }"
                  name="Email"
                  rules="required|email|confirmed:email"
              >
                  <v-text-field
                  v-model="user.confirm_email"
                  label="Confirm Email"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
              <validation-provider
                  v-slot="{ errors }"
                  name="Phone"
                  rules="required|min:17|max:17"
              >
                  <v-text-field
                  v-mask="phoneInputMask"
                  v-model="user.phone"
                  label="Phone"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>

              <validation-provider
                  v-slot="{ errors }"
                  name="Password"
                  rules="required|min:8"
                  vid="password"
              >
                  <v-text-field
                  v-model="user.password"
                  label="Password"
                  type="password"
                  :error-messages="errors"
                  outlined
                  class=""
                  dark
                  ></v-text-field>
              </validation-provider>
              <div class="d-flex flex-column justify-center">

  <v-checkbox
    v-model="user.contact_sms"
  >
    <template v-slot:label>
      <div>
        I agree with the
        <v-tooltip location="bottom">
          <template v-slot:activator="{ props }">
            <a
              target="_blank"
              href="https://www.thescraptrader.com/sms-terms-of-service/"
              v-bind="props"
              @click.stop
            >
            SMS Terms of Service
            </a>
          </template>
          Opens in new window
        </v-tooltip>
      </div>
    </template>
  
  </v-checkbox>
              
  <v-checkbox
    v-model="agree_tc"
  >
    <template v-slot:label>
      <div>
        I agree with the
        <v-tooltip location="bottom">
          <template v-slot:activator="{ props }">
            <a
              target="_blank"
              href="https://www.thescraptrader.com/terms-of-service/"
              v-bind="props"
              @click.stop
            >
              Terms & Conditions
            </a>
          </template>
          Opens in new window
        </v-tooltip>
      </div>
    </template>
  
  </v-checkbox>
              <v-btn
                :disabled="!agree_tc || invalid"
                  large
                  class="ma-2"
                  color="success"
                  @click="doRegister"
              >
                  Sign Up
              </v-btn>
              </div>
          </v-form>
      </validation-observer>
    </div>
  </div>
</template>
<style scoped>
.min-width {
  min-width: 354px;
}
</style>
<script>
import { AuthService } from '@/services/auth.service'
import { required, email, confirmed, min, max } from 'vee-validate/dist/rules'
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
extend('email', {
  ...email,
  message: 'Email must be valid'
})
extend('confirmed', {
  ...confirmed,
  message: 'Email must match'
})

export default {
  name: 'Register',
  components: {
    ValidationObserver,
    ValidationProvider
  },
  data () {
    return {
      agree_tc: false,
      phoneInputMask: ['+1 (', /\d/, /\d/, /\d/, ') ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/],
      valid: false,
      form: null,
      user: {
        company_name: '',
        company_address: '',
        company_city: '',
        company_state: '',
        company_zip: '',
        name: '',
        email: '',
        password: '',
        phone: '',
        confirm_password: '',
        contact_sms: false
      },
      error: ''
    }
  },
  computed: {

  },
  methods: {
    async doRegister () {
      try {
        await AuthService.makeRegister({
          email: this.user.email,
          phone: this.user.phone,
          password: this.user.password,
          company_name: this.user.company_name,
          company_address: this.user.company_address,
          company_city: this.user.company_city,
          company_state: this.user.company_state,
          company_zip: this.user.company_zip,
          contact_sms: this.user.contact_sms
        })
        this.error = ''

        await this.$store.dispatch('user/getCurrent')
        await this.$router.push('dashboard').catch(() => {})
      } catch (error) {
        if (error.status === 422) {
          console.log(error.message)
        }
        // this.$store.commit('toast/NEW', { type: 'error', message: error.message })
        this.error = error.status === 401 ? 'Invalid email or password.' : error.message
      }
    }
  }
}
</script>
