export default {
  computed: {
    $currentUser () {
      return this.$store.state.user.currentUser
    },
    $currentVendor () {
      return this.$store.state.user.currentVendor
    }
  }
}
