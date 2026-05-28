<template>
  <div>
    <v-list>
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="product ? product.categories[0].breadcrumbs: ''"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <template v-for="(thread, index) in productThreads">
      <v-list-item
         :key="index"
         :input-value="!thread.is_read"
         @click="$router.push({ name: 'messaging.conversation', params: { id: thread.id } })"
      >
        <v-list-item-avatar v-if="thread.messages[0].user" size="60">
          <v-img large :src="thread.participants[0] ? thread.participants[0].user.avatar.url : ''"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title v-html="thread.participants[0].user.first_name + ' ' + thread.participants[0].user.last_name"></v-list-item-title>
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

import { BaseService } from '../../services/base.service'
export default {
  name: 'ProductMessages',

  components: {

  },
  mounted () {
    this.getProductMessages()
    this.getProduct()
  },
  computed: {

  },
  watch: {

  },
  data () {
    return {
      product: null,
      productThreads: []
    }
  },
  methods: {
    async getProductMessages () {
      BaseService.request({ auth: true }).get('threads/product/' + this.$route.params.id)
        .then(response => { this.productThreads = response.data })
    },
    async getProduct () {
      BaseService.request({ auth: true }).get('products/' + this.$route.params.id)
        .then(response => { this.product = response.data })
    }
  }
}
</script>
<style scoped>

</style>
