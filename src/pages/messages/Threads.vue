<template>
  <div>
    <v-list v-if="getThreads.length === 0">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any messages at the moment.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <template v-for="(thread, index) in productThreads">
      <v-list-item
         :key="index"
         :input-value="!thread.is_read"
         @click="threadClicked(thread)"
      >
        <v-list-item-avatar v-if="thread.messages[0].user" size="60">
          <v-img large :src="thread.product.photos[0] ? thread.product.photos[0].url : ''"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title v-html="thread.product.categories[0].breadcrumbs"></v-list-item-title>
          <v-list-item-subtitle v-if="thread.messages[0].bid" v-html="$options.filters.toCurrency(thread.messages[0].bid) + '. ' + thread.messages[0].body"></v-list-item-subtitle>
          <v-list-item-subtitle v-else v-html="thread.messages[0].body"></v-list-item-subtitle>
          <v-list-item-subtitle>{{ thread.messages[0].created_at | moment('from') }}</v-list-item-subtitle>
        </v-list-item-content>

        <v-list-item-action v-if="!thread.is_read">
          <v-badge color="error"></v-badge>
        </v-list-item-action>
      </v-list-item>
      <v-divider :key="'thread-divider' + index"></v-divider>
    </template>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'MyMessages',

  components: {

  },
  mounted () {
    this.getMessages()
  },
  computed: {
    ...mapGetters('messages', [
      'getThreads'
    ]),
    productThreads () { // This will only show 1 item for the same product
      return this.getThreads.filter((item, index, self) => {
        return self.findIndex(t => t.product_id === item.product_id) === index
      })
    }
  },
  watch: {

  },
  data () {
    return {

    }
  },
  methods: {
    async getMessages () {
      await this.$store.dispatch('messages/getThreads')
    },
    threadClicked (thread) {
      const threadsOfSameProduct = this.getThreads.filter(item => item.product_id === thread.product_id)
      if (threadsOfSameProduct.length === 1) this.$router.push({ name: 'messaging.conversation', params: { id: thread.id } })
      else this.$router.push({ name: 'messaging.product', params: { id: thread.product_id } })
    }
  }
}
</script>
<style scoped>

</style>
