<template>
  <v-card :elevation="0" class="px-2">
    <v-list v-if="getNotifications.length === 0" class="notifications-list overflow-y-auto">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any notification at the moment.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <v-list v-else two-line class="notifications-list overflow-y-auto">
      <template v-for="(item, index) in getNotifications">
        <template v-if="item.type === 'Comment'">
            <v-list-item
                :key="index"
                @click="viewNotification(item)"
                >
                <v-list-item-avatar :size="60">
                    <v-img :src="item.data.commenter_avatar.url"></v-img>
                </v-list-item-avatar>
                <v-list-item-content>
                    <v-list-item-title v-html="item.data.commenter_name"></v-list-item-title>
                    <v-list-item-subtitle v-html="item.message"></v-list-item-subtitle>
                </v-list-item-content>
            </v-list-item>
        </template>
      </template>
    </v-list>
  </v-card>
</template>

<script>
// import { NotificationsService } from '../../services/notifications.service'
import { mapGetters } from 'vuex'
export default {
  name: 'Notifications',

  components: {
      
  },
  mounted () {

  },
  computed: {
    ...mapGetters('notifications', [
      'getNotifications'
    ])
  },
  watch: {
    
  },
  data () {
    return {
      
    }
  },
  methods: {
    viewNotification (notification) {
      this.$store.dispatch('notifications/deleteNotification', notification)
      this.$router.push({ name: 'post.comments', params: { id: notification.data.commentable_id } })
    }
  }
}
</script>
<style scoped>
.notifications-list {
  max-height: 83vh;
}
</style>
