<template>
  <div>
    <UiToastList/>
    <v-app class="v-app">
      <!-- Sizes your content based upon application components -->
      <v-main>

        <!-- Provides the application the proper gutter -->
        <v-container fluid>

          <!-- If using vue-router -->
          <router-view></router-view>
        </v-container>
      </v-main>

      <v-footer app>
        <!-- -->
      </v-footer>
    </v-app>
  </div>

</template>
<style scoped>
  .v-app{
    background: #041433 url(/img/background.svg) center!important;
  }
</style>
<script>
import UiToastList from '@/components/UiToastList'
export default {
  name: 'PublicLayout',
  components: {
    UiToastList
  }
}
</script>
