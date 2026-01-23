<template>
  <transition mode="out-in" name="fade">
    <router-view/>
  </transition>
</template>

<script>

export default {
  name: 'Login',
  data: () => ({
    primaryDrawer: {
      model: null
    }
  })
};
</script>
