<template>
  <div class="app-container">
    <NavBar />
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import NavBar from './components/nav-bar.vue';

onMounted(() => {

 })
</script>

<style>

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #fff;
}

.app-container {
  min-height: 100vh;
}

.text-center {
  text-align: center;
}

.mt-20 {
  margin-top: 20px;
}
</style>