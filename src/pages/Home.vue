<template>
  <div>
    <div class="d-flex justify-center ma-6">
      <v-img max-height="150" max-width="150" src="/img/scrap-logov3.png"></v-img>
    </div>
    <div class="d-flex justify-center">
      <v-btn
        class="ma-2"
        color="info"
        to="/login"
      >
        Login
      </v-btn>
      <v-btn
        class="ma-2"
        color="success"
        to="/register"
      >
        Register
      </v-btn>
    </div>
  </div>
</template>

<script>

export default {
  name: 'IndexPage',

  components: {

  },

  data () {
    return {

    }
  },

  methods: {

  }
}
</script>
