export default {
  computed: {
    $currentLocation () {
      return this.$store.state.user.currentLocation
    }
  }
}
