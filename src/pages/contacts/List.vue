<template>
  <div class="pa-2">
    <p>Friend Requests</p>
    <v-list v-if="pendingFriendRequests.length === 0">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any friend requests at the moment.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <template v-for="(friend_request, index) in pendingFriendRequests">
      <v-list-item
         :key="'fr' + index"
      >
        <v-list-item-avatar v-if="friend_request.avatar.url" size="60">
          <v-img large :src="friend_request.avatar.url"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title v-html="(friend_request.first_name + ' ' + friend_request.last_name)"></v-list-item-title>
          <v-list-item-subtitle v-html="!friend_request.vendors[0].name? '' : friend_request.vendors[0].name"></v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action>
              <v-btn color="green" :loading="friend_request.loading" @click="acceptRequest(friend_request)">Accept</v-btn>
        </v-list-item-action>
      </v-list-item>
      <v-divider :key="'fr-divider' + index"></v-divider>
    </template>
    <p class="mt-4 mb-2">Friend Invites</p>
    <v-list v-if="pendingFriendInvites.length === 0">
        <v-list-item>
            <v-list-item-content>
                <v-list-item-subtitle v-html="'You do not have any pending friend invites at the moment.'"></v-list-item-subtitle>
            </v-list-item-content>
        </v-list-item>
    </v-list>
    <template v-for="(friend_invite, index) in pendingFriendInvites">
      <v-list-item
         :key="'fi' + index"
      >
        <v-list-item-avatar v-if="friend_invite.avatar.url" size="60">
          <v-img large :src="friend_invite.avatar.url"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title v-html="(friend_invite.first_name + ' ' + friend_invite.last_name)"></v-list-item-title>
          <v-list-item-subtitle v-html="!friend_invite.vendors[0].name ? '' : friend_invite.vendors[0].name"></v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action>
              <v-btn color="red" :loading="friend_invite.loading" @click="cancelInvite(friend_invite)">Cancel</v-btn>
        </v-list-item-action>
      </v-list-item>
      <v-divider :key="'fi-divider' + index"></v-divider>
    </template>
    <p class="mt-4 mb-2">Add Friends</p>
    <v-autocomplete
        v-model="model"
        :items="items"
        :loading="isLoading"
        :search-input.sync="search"
        color="white"
        hide-no-data
        hide-selected
        item-text="Description"
        item-value="id"
        label="Person's name"
        placeholder="Start typing to Search"
        prepend-icon="mdi-database-search"
        return-object
        multiple
      >
      <template v-slot:selection="data">
        <v-chip
          v-bind="data.attrs"
          :input-value="data.selected"
          close
          @click="data.select"
          @click:close="remove(data.item)"
        >
          <v-avatar left>
            <v-img :src="data.item.avatar.url"></v-img>
          </v-avatar>
          {{ data.item.first_name }} {{ data.item.last_name}}
        </v-chip>
      </template>
      <template v-slot:item="data">
        <template>
          <v-list-item-avatar>
            <img :src="data.item.avatar.url">
          </v-list-item-avatar>
          <v-list-item-content>
            <v-list-item-title v-html="data.item.first_name + ' ' + data.item.last_name"></v-list-item-title>
            <v-list-item-subtitle v-html="!data.item.vendors[0].name? '' : data.item.vendors[0].name"></v-list-item-subtitle>
          </v-list-item-content>
        </template>
      </template>
    </v-autocomplete>
    <div class="d-flex flex-row-reverse"><v-btn color="green" :loading="inviting" v-if="model.length" @click="sendInvite">Send Invite</v-btn></div>
    <p class="mt-4 mb-2">My Friends</p>
    <v-list
      subheader
      two-line
    >
      <v-list-item
        v-for="friend in friends"
        :key="friend.id"
      >
        <v-list-item-avatar>
          <v-img large :src="friend.avatar.url"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title v-text="(friend.first_name + ' ' + friend.last_name)"></v-list-item-title>

          <v-list-item-subtitle v-text="friend.vendors[0].name"></v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action>
              <v-btn color="red" :loading="friend.loading" @click="unfriend(friend)">Unfriend</v-btn>
        </v-list-item-action>
      </v-list-item>

      <v-list-item v-if="friends.length === 0">
          <v-list-item-content>
              <v-list-item-subtitle v-html="'You do not have any friend requests at the moment.'"></v-list-item-subtitle>
          </v-list-item-content>
      </v-list-item>

    </v-list>

    <p class="mt-4 mb-2">My Groups</p>
    <v-list
      subheader
      two-line
    >
      <v-list-item
        v-for="group in groups"
        :key="group.id"
      >

        <v-list-item-content>
          <v-list-item-title v-text="group.name"></v-list-item-title>

          <v-list-item-subtitle v-text="group.contacts.length + ' contacts'"></v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action>
          <v-col><v-btn color="blue" @click="$router.push({name: 'contacts.groups.edit', params: { id: group.id }})" :loading="group.loading" >Edit</v-btn> <v-btn color="red" @click="deleteGroup(group)" :loading="group.loading" >Delete</v-btn></v-col>
        </v-list-item-action>
      </v-list-item>
      <v-list-item v-if="groups.length === 0">
        <v-list-item-content>
          <v-list-item-title v-text="'You do not have any contact groups.'"></v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
    <v-btn class="mt-4" color="green" @click="$router.push({name: 'contacts.groups.create', params: { id: null }})">Add Group</v-btn>
  </div>
</template>

<script>
import { API_URL } from '../../.env'
import { BaseService } from '../../services/base.service'
export default {
  name: 'List',

  components: {

  },
  mounted () {

  },
  computed: {
    groups () {
      return this.$currentUser.groups
    },
    friends () {
      return this.$currentUser.friends
    },
    pendingFriendRequests () {
      return this.$currentUser.pending_friends_from
    },
    pendingFriendInvites () {
      return this.$currentUser.pending_friends_to
    },
    fields () {
      if (!this.model) return []

      return Object.keys(this.model).map(key => {
        return {
          key,
          value: this.model[key] || 'n/a'
        }
      })
    },
    items () {
      return this.entries.map(entry => {
        const Description = entry.first_name + ' ' + entry.last_name
        return Object.assign({}, entry, { Description })
      })
    }
  },
  watch: {
    search (val) {
      // Items have already been loaded
      if (this.items.length > 0) return

      // Items have already been requested
      if (this.isLoading) return

      this.isLoading = true

      // Lazily load input items
      BaseService.request({ auth: true }).get(`${API_URL}/api/user/notfriends`)
        .then(res => {
          // const { count, entries } = res
          this.count = res.data.length
          this.entries = res.data
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (this.isLoading = false))
    }
  },
  data () {
    return {
      entries: [],
      isLoading: false,
      model: [],
      search: null,
      count: 0,
      inviting: false
    }
  },
  methods: {
    remove (item) {
      const index = this.model.indexOf(item)
      if (index >= 0) this.model.splice(index, 1)
    },
    sendInvite () {
      this.inviting = true
      const user_ids = this.model.map(elem => elem.id)
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/send_friend_requests`, { user_ids: user_ids })
        .then(res => {
          this.entries = []
          this.model = []
          this.$store.commit('user/SET_CURRENT_USER', res.data)
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (this.inviting = false))
    },
    acceptRequest (elem) {
      elem.loading = true
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/accept_friend_requests`, { user_id: elem.id })
        .then(res => {
          console.log(res.data)
          const index = this.pendingFriendRequests.indexOf(elem)
          if (index >= 0) this.pendingFriendRequests.splice(index, 1)
          this.$store.commit('user/SYNC_CURRENTUSER_FRIENDS', res.data.friends)
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => {
          elem.loading = false
        })
    },
    cancelInvite (elem) {
      elem.loading = true
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/cancel_friend_requests`, { user_id: elem.id })
        .then(res => {
          const index = this.pendingFriendInvites.indexOf(elem)
          if (index >= 0) this.pendingFriendInvites.splice(index, 1)
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => {
          elem.loading = false
        })
    },
    unfriend (elem) {
      elem.loading = true
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/unfriend`, { user_id: elem.id })
        .then(res => {
          const index = this.friends.indexOf(elem)
          if (index >= 0) this.friends.splice(index, 1)
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => {
          elem.loading = false
        })
    },
    deleteGroup (group) {
      group.loading = true
      BaseService.request({ auth: true }).delete(`${API_URL}/api/user/groups/${group.id}`)
        .then(() => {
          this.$store.dispatch('user/getCurrent')
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (group.loading = false))
    }
  }
}
</script>
<style scoped>

</style>
