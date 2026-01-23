<template>
  <v-footer :inset="inset" app class="d-print-none">
    <span class="px-4">&copy; {{ new Date().getFullYear() }}</span>
  </v-footer>
</template>

<script>
export default {
  name: 'app-layout-footer',
  props: ['inset']
};
</script>
