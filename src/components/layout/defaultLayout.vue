
<template>
  <div class="min-h-screen flex flex-col">
    <pageHeader />
    <main class="grow">
      <router-view />
    </main>
    <pageFooter />
  </div>
</template>

<script setup>
import pageHeader from './pageHeader.vue'
import pageFooter from './pageFooter.vue'
</script>