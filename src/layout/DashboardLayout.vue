<template>
  <div>
    <v-app>
      <v-navigation-drawer dark v-model="navOpen" :touchless="true" app>
        <!-- -->
        <div class="text-center">
          <v-avatar
            :size="128"
            class="mt-8 mb-4 mx-auto"
          >
            <img :src="avatar" >
          </v-avatar>
          <div>
            {{ $currentVendor.name }}
          </div>
          
        </div>
        <v-list
          nav
        >
          <v-list-item @click="$router.push({name: 'dashboard'})" :disabled="currentRouteName == 'dashboard' || !isProfileComplete">
            <v-list-item-icon>
              <v-icon>mdi-format-list-bulleted-square</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Home</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item v-if="$currentUser.super_admin" @click="$router.push({name: 'superadmin.pending_products'})" :disabled="currentRouteName == 'superadmin.pending_products' || !isProfileComplete">
            <v-list-item-icon>
              <v-icon>mdi-format-list-checks</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Pending Products</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item v-if="$currentVendor" @click="$router.push({name: 'shop.products', params: { id: $currentVendor.id }})" :disabled="(currentRouteName == 'shop.products' && $route.params.id == $currentUser.vendor) || !isProfileComplete">
            <v-list-item-icon>
              <v-icon>mdi-store</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>My Shop</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item @click="$router.push({name: 'messaging.threads'})" :disabled="currentRouteName == 'messaging.threads' || !isProfileComplete">
            <v-list-item-icon>
              <v-icon>mdi-forum</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Messages</v-list-item-title>
            </v-list-item-content>

            <v-list-item-action  v-if="unreadMessages > 0">
              <v-badge
                color="red"
                :content="unreadMessages"
              >
              </v-badge>
            </v-list-item-action>

          </v-list-item>

          <v-list-item @click="$router.push({name: 'contacts.list'})" :disabled="currentRouteName == 'contacts.list' || !isProfileComplete">
            <v-list-item-icon>
              <v-icon>
                mdi-account-multiple
              </v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Contacts</v-list-item-title>
            </v-list-item-content>

            <v-list-item-action  v-if="friendRequests > 0">
              <v-badge
                color="red"
                :content="friendRequests"
              >
              </v-badge>
            </v-list-item-action>
            
          </v-list-item>

          <v-list-item @click="$router.push({name: 'account.profile'})" :disabled="currentRouteName == 'account.profile'">
            <v-list-item-icon>
              <v-icon>mdi-account</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Account</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item @click="$router.push({name: 'account.billing'})" :disabled="currentRouteName == 'account.billing'">
            <v-list-item-icon>
              <v-icon>mdi-credit-card</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>Billing</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item @click="logout">
            <v-list-item-icon>
              <v-icon>mdi-logout-variant</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>Logout</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>

      <v-app-bar dark large app color="#041433">
        <!-- -->
        <template v-if="currentRouteName === 'products.new'">
          <v-app-bar-nav-icon app @click="$router.back()"><v-icon>mdi-chevron-left</v-icon></v-app-bar-nav-icon>
          <v-toolbar-title>New Product</v-toolbar-title>
        </template>

        <template v-else-if="currentRouteName === 'products.edit'">
          <v-app-bar-nav-icon app @click="$router.back()"><v-icon>mdi-chevron-left</v-icon></v-app-bar-nav-icon>
          <v-toolbar-title>Edit Product</v-toolbar-title>
        </template>

        <template v-else-if="currentRouteName === 'products.view'">
          <v-app-bar-nav-icon app @click="$router.back()"><v-icon>mdi-chevron-left</v-icon></v-app-bar-nav-icon>
          <v-toolbar-title>Product View</v-toolbar-title>
        </template>

        <template v-else-if="currentRouteName === 'messaging.new_thread'">
          <v-app-bar-nav-icon app @click="$router.back()"><v-icon>mdi-chevron-left</v-icon></v-app-bar-nav-icon>
          <v-toolbar-title>New Message</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn @click="newMessageSubmit" color="success">
            Send
          </v-btn>
        </template>
        <template v-else-if="currentRouteName === 'account.notifications'">
          <v-app-bar-nav-icon app @click="$router.replace({ name: 'dashboard' })"><v-icon>mdi-chevron-left</v-icon></v-app-bar-nav-icon>
          <v-toolbar-title>My Notifications</v-toolbar-title>
        </template>
        <template v-else>
          <v-app-bar-nav-icon app @click.stop="navOpen = !navOpen"></v-app-bar-nav-icon>
          <v-toolbar-title><v-img contain max-height="60" max-width="200" src="/img/scrap-logov4.png"></v-img></v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="$router.push({ name: 'account.notifications'})">
            <v-badge
              :value="getNotificationsCount"
              bordered
              top
              color="red accent-4"
              :content="getNotificationsCount"
              offset-x="10"
              offset-y="10"
            >
              <v-icon>
                mdi-bell
              </v-icon>
            </v-badge>
          </v-btn>
        </template>
      </v-app-bar>

      <v-dialog
        v-model="dialog"
        max-width="290"
      >
        <v-card>
          <v-card-title class="text-h5">
            Manage Another Shop
          </v-card-title>

          <v-card-text>
            <v-radio-group v-if="$currentUser.vendors.length" v-model="current_vendor_id">
              <v-radio
                v-for="vendor in $currentUser.vendors"
                :key="vendor.id"
                :label="vendor.name"
                :value="vendor.id"
              ></v-radio>
            </v-radio-group>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              color="green darken-1"
              text
              @click="dialog = false"
            >
              Close
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- Sizes your content based upon application components -->
      <v-main>

        <!-- Provides the application the proper gutter -->
        <v-container class="pa-0" fluid>

          <!-- If using vue-router -->
          <transition :name="transition">
            <router-view></router-view>
          </transition>
        </v-container>
      </v-main>

      <v-dialog
        v-model="morePhotos"
        max-width="290"
      >
        <v-card>
          <v-card-title class="text-h5">
            Provide more photos
          </v-card-title>

          <v-card-text>
            We require at least 3 product photos.
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="green darken-1"
              text
              @click="morePhotos = false"
            >
              Okay!
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-app>
  </div>

</template>
<script>
import { mapGetters } from 'vuex'
import { AuthService } from '../services/auth.service'
import { DOMAIN_TITLE, PUSHER_APP_KEY, PUSHER_APP_CLUSTER, API_URL } from '../.env'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js' // eslint-disable-line no-unused-vars

export default {
  name: 'DashboardLayout',
  data () {
    return {
      navOpen: false,
      appName: null,
      morePhotos: false,
      dialog: false,
      allow_sound: false
    }
  },
  mounted () {
    const that = this

    this.appName = DOMAIN_TITLE

    this.$store.dispatch('messages/getThreads')

    window.Echo = new Echo({
      broadcaster: 'pusher',
      key: PUSHER_APP_KEY,
      cluster: PUSHER_APP_CLUSTER,
      encrypted: true,
      authEndpoint: API_URL + '/broadcasting/auth',
      auth: {
        headers: {
          Authorization: AuthService.getBearer()
        }
      }
    })

    window.Echo.private('User' + '.' + that.$currentUser.id)
      .listen('.App\\Events\\NewThreadMessage', (e) => {
        if (that.currentRouteName === 'messaging.conversation' && parseInt(that.$route.params.id) === parseInt(e.message.thread.id)) {
          that.$store.dispatch('messages/getThread', that.$route.params.id)
          that.$store.dispatch('messages/appendBid', e.message)
        } else {
          that.$store.dispatch('messages/getThreads')
        }
      })
      .listen('.App\\Events\\NewFriendRequest', (e) => {
        that.$store.dispatch('user/getCurrent')
      })
      .listen('.App\\Events\\FriendsUpdated', (e) => {
        that.$store.dispatch('user/getCurrent')
      })
  },
  destroyed () {
    window.Echo.leave('User' + '.' + this.$currentUser.id)
  },
  components: {

  },
  computed: {
    ...mapGetters('user', [
      'getCurrentUser',
      'getCurrentVendor'
    ]),
    ...mapGetters('messages', [
      'newThread',
      'getThreads'
    ]),
    ...mapGetters('notifications', [
      'getNotifications',
      'getNotificationsCount'
    ]),
    current_vendor_id: {
      get () {
        return this.$store.state.user.currentVendor.id
      },
      set (id) {
        const vendor = this.$currentUser.vendors.find(obj => {
          return obj.id === id
        })
        this.$store.commit('user/SET_CURRENT_VENDOR', vendor)
      }
    },
    avatar () {
      if (this.$currentUser.avatar) return this.$currentUser.avatar.url
      return 'https://ui-avatars.com/api/?name=' + this.$currentUser.display_name + '&color=7F9CF5&background=EBF4FF&size=512'
    },
    isProfileComplete () {
      if (this.$currentUser.first_name && this.$currentUser.last_name) return true
      else return false
    },
    currentRouteName () {
      return this.$route.name.length ? this.$route.name : ''
    },
    transition () {
      if (this.$route.meta.transition) return this.$route.meta.transition
      else return 'fade'
    },
    unreadMessages () {
      return this.getThreads.filter(thread => {
        return thread.is_read === false
      }).length
    },
    friendRequests () {
      return this.$currentUser.pending_friends_from.length
    }
  },
  watch: {
    getLocationPermission: function (newVal) {
      if (newVal === 'granted') {
        this.setUserLocation()
      }
    }
  },
  methods: {
    async logout () {
      await AuthService.makeLogout()
    },
    newProductSubmit () {
      if (this.newProduct.photos.length < 3) {
        this.morePhotos = true
      } else {
        const newProductObj = { ...this.newProduct }
        newProductObj.vendor_id = this.$currentVendor.id

        this.$store.dispatch('products/newProduct', newProductObj)
        this.$router.back()
      }
    },
    newMessageSubmit () {
      this.$store.dispatch('messages/newThread', this.newThread)
      this.$router.replace({ name: 'messaging.threads' })
    }
  }
}
</script>

<style scoped>
.slide-leave-active,
.slide-enter-active {
  transition: 1s;
}
.slide-enter {
  transform: translate(100%, 0);
}
.slide-leave-to {
  transform: translate(-100%, 0);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity .5s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  opacity: 0;
}
</style>
