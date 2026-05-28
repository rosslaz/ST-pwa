<template>
  <div>
    <div class="d-flex justify-center ma-6">
      <v-img max-height="150" max-width="150" src="/img/scrap-logov3.png"></v-img>
    </div>
    <div class="d-flex justify-center py-5">
      <div class="min-width">
        <v-text-field
          v-model="email"
          label="Email"
          outlined
          class=""
          dark
        ></v-text-field>

        <v-text-field
          v-model="password"
          label="Password"
          type="password"
          outlined
          class=""
          dark
        ></v-text-field>
        <div class="d-flex flex-column justify-center">
          <v-btn
            large
            class="ma-2"
            color="success"
            @click="makeLogin"
          >
            Sign In
          </v-btn>
          <v-btn
            small
            class="ma-2"
            to="/"
          >
            Forgot Password?
          </v-btn>
          <p class="text-center white--text my-10 text-overline">OR</p>
          <v-btn
            large
            class="ma-2"
            color="primary"
            to="/register"
          >
            Create an Account
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.min-width {
  min-width: 354px;
}
.login-form{
  background: #bed3fd;
}
</style>
<script>
import { AuthService } from '@/services/auth.service'

export default {
  name: 'Login',
  data () {
    return {
      email: '',
      password: '',
      error: ''
    }
  },

  methods: {
    async makeLogin () {
      try {
        await AuthService.makeLogin({ email: this.email, password: this.password })
        this.error = ''
        await this.$store.dispatch('user/getCurrent')
        await this.$router.push('dashboard').catch(() => {})
      } catch (error) {
        this.$store.commit('toast/NEW', { type: 'error', message: error.message })
        this.error = error.status === 401 ? 'Invalid email or password.' : error.message
      }
    }
  }
}
</script>
