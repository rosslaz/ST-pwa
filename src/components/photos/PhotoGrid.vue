<template>
    <div>
    <v-img v-if="photos.length === 1" :src="optimizePhoto(photos[0])" :height="300"></v-img>
    <agile :navButtons="false" :dots="true" :infinite="true" :autoplay-speed="5000" v-else :perPage="1">
      <div class="slide"
        v-for="(photo,i) in photos"
        :key="i"
      >
        <v-img :src="photo.sizes.medium.url" :height="300"></v-img>
      </div>
      <template slot="prevButton">prev</template>
      <template slot="nextButton">next</template>
    </agile>
    </div>
</template>

<script>
import { VueAgile } from 'vue-agile'
export default {
  name: 'PhotoGrid',
  components: {
    agile: VueAgile
  },
  props: {
    photos: Array,
    title: String
  },
  data: () => ({
    
  }),
  computed: {

  },
  methods: {
    optimizePhoto (photo) {
      if (photo.sizes.medium) {
        return photo.sizes.medium.url
      } else {
        return photo.url
      }
    }
  }
}
</script>
<style>
.agile__list {
  -ms-touch-action: pan-y;
  touch-action: pan-y;
}
.agile{
  width: 100%;
}

.agile__actions {
    position: absolute;
    bottom: 10px;
    z-index: 1;
    left: 0;
    right: 0;
}

.agile__nav-button{
  background: transparent;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 24px;
  transition-duration: .3s;
}

.agile__nav-button:hover{
  color: #888;
}

ul.agile__dots{
  margin: 0 10px;
  padding-left: 0;
}
.agile__dot{
  margin: 0 10px;
}

.agile__dot button {
  background-color: #aaa;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: block;
  height: 10px;
  font-size: 0;
  line-height: 0;
  margin: 0;
  padding: 0;
  transition-duration: .3s;
  width: 10px;
}

.agile__dot--current button, .agile__dot:hover button {
    background-color: #fff;
}

.slide {
  align-items: center;
  color: #fff;
  display: flex;
  height: 300px;
  justify-content: center;
}
</style>
