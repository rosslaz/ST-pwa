<template>
    <div class="my-2">
        <v-img :height="300" :src="src" @click="cropping = true"></v-img>
        <div class="fullscreen flex flex-wrap content-center" v-show="cropping">
            <croppa v-model="croppa"
                :width="384"
                :height="384"
                :prevent-white-space="true"
                :initial-image="src"
                :show-remove-button="false"
                ></croppa>
            <div class="text-center">
                <v-btn @click="cropping = false">Done</v-btn>
            </div>
        </div>
    </div>
</template>
<style scoped>
.fullscreen {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: #000;
    z-index: 999;
}
</style>
<script>

export default {
  name: 'EditableImage',
  components: {

  },
  props: {
    src: String
  },
  data: () => ({
    croppa: null,
    cropping: false
  }),
  computed: {

  }
}
</script>
