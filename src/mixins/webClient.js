export default {
  computed: {
    $webClient () {
      if (window.matchMedia('(display-mode: standalone)').matches) return 'standalone'
      else return 'web-browser'
    }
  }
}
