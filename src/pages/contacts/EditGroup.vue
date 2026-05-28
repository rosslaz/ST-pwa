<template>
  <div class="pa-2">
    <v-text-field v-model="group.name" label="Group Name" outlined dark>
      <template v-slot:append-outer>
        <v-btn :loading="saving" :disabled="group.name.length < 3" @click="saveGroup" class="pa-7">
          <v-icon :size="45" color="primary">
            mdi-content-save
          </v-icon>
        </v-btn>
      </template>
    </v-text-field>
    <template v-if="group.id">
      <p>Group Members</p>
      <v-list>
        <v-list-item v-for="contact in group.contacts" :key="contact.id">
          <v-list-item-avatar v-if="contact.avatar.url" size="60">
            <v-img large :src="contact.avatar.url"></v-img>
          </v-list-item-avatar>

          <v-list-item-content>
            <v-list-item-title v-html="(contact.first_name + ' ' + contact.last_name)"></v-list-item-title>
            <v-list-item-subtitle v-html="!contact.vendors[0].name ? '' : contact.vendors[0].name"></v-list-item-subtitle>
          </v-list-item-content>
          <v-list-item-action>
            <v-btn color="red" @click="removeFromGroup(contact)" :loading="contact.loading">Delete</v-btn>
          </v-list-item-action>
        </v-list-item>
        <v-list-item v-if="group.contacts.length === 0">
          <v-list-item-content>
            <v-list-item-subtitle
              v-html="'You do not have any contacts in this group at the moment.'"></v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <v-autocomplete v-model="model" :items="items" :loading="isLoading" :search-input.sync="search" color="white"
        hide-no-data hide-selected item-text="Description" item-value="id" label="Person's name"
        placeholder="Start typing to Search" prepend-icon="mdi-database-search" return-object multiple>
        <template v-slot:selection="data">
          <v-chip v-bind="data.attrs" :input-value="data.selected" close @click="data.select"
            @click:close="remove(data.item)">
            <v-avatar left>
              <v-img :src="data.item.avatar.url"></v-img>
            </v-avatar>
            {{ data.item.first_name }} {{ data.item.last_name }}
          </v-chip>
        </template>
        <template v-slot:item="data">
          <template v-if="typeof data.item !== 'object'">
            <v-list-item-content v-text="data.item"></v-list-item-content>
          </template>
          <template v-else>
            <v-list-item-avatar>
              <img :src="data.item.avatar.url">
            </v-list-item-avatar>
            <v-list-item-content>
              <v-list-item-title v-html="data.item.first_name + ' ' + data.item.last_name"></v-list-item-title>
              <v-list-item-subtitle
                v-html="!data.item.vendors[0].name ? '' : data.item.vendors[0].name"></v-list-item-subtitle>
            </v-list-item-content>
          </template>
        </template>
      </v-autocomplete>
      <div class="d-flex flex-row-reverse"><v-btn color="green" :loading="inviting" v-if="model.length"
          @click="addToGroup">Add To Group</v-btn></div>

    </template>
  </div>
</template>

<script>
import { API_URL } from '../../.env'
import { BaseService } from '../../services/base.service'
export default {
  name: 'EditGroup',

  components: {

  },
  mounted () {
    if (this.$route.params.id) {
      BaseService.request({ auth: true }).get(`${API_URL}/api/user/groups/${this.$route.params.id}`)
        .then((res) => {
          this.group = res.data
        })
    }
  },
  computed: {
    friends () {
      return this.$currentUser.friends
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

      this.count = this.friends.length
      this.entries = this.friends
      this.isLoading = false
    }
  },
  data () {
    return {
      entries: [],
      isLoading: false,
      model: [],
      search: null,
      count: 0,
      group: {
        id: null,
        name: ''
      },
      saving: false
    }
  },
  methods: {
    remove (item) {
      const index = this.model.indexOf(item)
      if (index >= 0) this.model.splice(index, 1)
    },
    removeFromGroup (contact) {
      contact.loading = true
      const data = {
        remove_contacts: [contact].map((e) => e.id)
      }
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/groups/${this.group.id}?_method=PUT`, data)
        .then(res => {
          this.$store.dispatch('user/getCurrent')
          this.group = res.data
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => (contact.loading = false))
    },
    saveGroup () {
      this.saving = true
      if (!this.group.id) {
        BaseService.request({ auth: true }).post(`${API_URL}/api/user/groups`, this.group)
          .then(res => {
            this.$store.dispatch('user/getCurrent')
            this.$router.replace({ name: 'contacts.groups.edit', params: { id: res.data.id } })
            BaseService.request({ auth: true }).get(`${API_URL}/api/user/groups/${this.$route.params.id}`)
              .then((res) => {
                this.group = res.data
              })
          })
          .catch(err => {
            console.log(err)
          })
          .finally(() => (this.saving = false))
      } else {
        BaseService.request({ auth: true }).post(`${API_URL}/api/user/groups/${this.group.id}?_method=PUT`, this.group)
          .then(res => {
            this.$store.dispatch('user/getCurrent')
            this.group = res.data
          })
          .catch(err => {
            console.log(err)
          })
          .finally(() => (this.saving = false))
      }
    },
    addToGroup () {
      const data = {
        new_contacts: this.model.map((e) => e.id)
      }
      BaseService.request({ auth: true }).post(`${API_URL}/api/user/groups/${this.group.id}?_method=PUT`, data)
        .then(res => {
          this.$store.dispatch('user/getCurrent')
          this.group = res.data
        })
        .catch(err => {
          console.log(err)
        })
        .finally(() => {
          this.saving = false
          this.entries = []
          this.model = []
        })
    }
  }
}
</script>
<style>
.v-text-field--outlined .v-input__prepend-outer,
.v-text-field--outlined .v-input__append-outer {
  margin-top: 0
}
</style>
