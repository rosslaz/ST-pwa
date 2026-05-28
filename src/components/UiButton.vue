<template>
  <button @click="onClick">
    <font-awesome-icon v-if="loading" icon="spinner" class="mr-2 animate-spin" />
    <slot></slot>
  </button>
</template>

<script>

export default {
  name: 'UiButton',
  components: {

  },
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    onClick: {
      type: Function,
      required: true
    }
  }
}
</script>
