<template>
  <div class="navbar-container">
    <div class="logo">
      <router-link to="/" class="nav-link"><img src="../assets/narbar/CLBD.png" alt="CLBD Logo" /></router-link>
    </div>
    <div class="nav-links">
      <router-link to="/profile" class="nav-link">Profile 关于</router-link>
      <router-link to="/service" class="nav-link">Service 服务</router-link>
      <router-link to="/project" class="nav-link">Project 项目</router-link>
      <img src="../assets/narbar/user.png" alt="User img">
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.navbar-container {
  position: fixed; 
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  padding: 0 20px;
  margin: 10px auto;
  width: 80%;
  height: 80px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); 
  border-radius: 40px;
  z-index: 9999; 
}

img {
  height: 50px;
}

.nav-links {
  display: flex;
  gap: 60px;
  margin-left: auto;
  padding-right: 60px; 
  align-items: center; 
  font-weight: bold; 
  text-decoration: none;
  color: inherit; 
}

.nav-link {
  text-decoration: none;
  color: #000;
  font-size: 16px;
  transition: color 0.3s ease;
}
.nav-link:hover {
  color: #007bff;
}
</style>