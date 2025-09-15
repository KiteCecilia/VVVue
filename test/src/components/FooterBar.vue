<template>
  <div class="footer-container">
    <div class="top-section">
      <h2 class="contact-us">Contact Us</h2>
      <img class="plane" src="../assets/Footer/footerlg.png" alt="">
      <div class="logo">
      </div>
    </div>

    <div class="bottom-section">
      <div class="column">
        <h3>Navigation</h3>
        <ul>
          <li>Profile</li>
          <li>Service</li>
          <li>Project</li>
        </ul>
      </div>
      <div class="column">
        <h3>Contact</h3>
        <p>hexingchi@hdu.edu.cn</p>
        <p>15168401159</p>
      </div>
      <div class="column">
        <h3>Location</h3>
        <p>杭州市钱塘区海聚中心5幢2层 (总部)</p>
      </div>
      <div class="column">
        <h3>Social media</h3>
        <div class="wechat-icon"></div>
      </div>
      <div class="date">2025/7/18 Hangzhou China</div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.footer-container {
  min-height: 600px; 
  height: auto; 
  width: 100%;
  background-color: #1a1a1a; 
  color: #fff; 
  padding: 40px 20px;
  box-sizing: border-box;
  border-radius: 80px 80px 0 0;
  display: flex;
  flex-direction: column;
  align-items: center; 
}


.top-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40px;
}
.plane{
  width: 60px;
  margin-top: 20px; 
  margin-bottom: 40px;
}
.contact-us {
  font-family: "Poppins", sans-serif; 
  font-weight: 500;       
  font-style: normal;      
  font-size: 64px;        
  line-height: 100%;       
  letter-spacing: -0.03em;  
  margin-top: 30px; 
  margin-bottom: 20px;
}
.contact-us::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 2px;
}
.logo {
  width: 400px;
  height: 400px;
  background-image: url('../assets/Footer/footerlogo.png'); 
  background-size: cover;
  background-position: center;
  margin-top: 20px;
}

.bottom-section {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: flex-start;
  margin-top: 50px;
}
.column {
  flex: 1;
  min-width: 200px;
  margin: 0 10px;
}
.column h3 {
  font-family: "Poppins", sans-serif; 
  font-weight: 500;         
  font-style: normal;       
  font-size: 36px;          
  line-height: 100%;        
  letter-spacing: -0.05em;  
  margin-bottom: 10px;
}
.column ul {
  list-style: none;
  padding: 0;
}
.column ul li {
  margin-bottom: 6px;
  cursor: pointer;
  transition: color 0.3s ease;
}
.column ul li:hover {
  color: #007bff;
}
.column p {
  margin-bottom: 4px;
}

.wechat-icon {
  width: 30px;
  height: 30px;
  background-image: url('../assets/Footer/wechat.png'); 
  background-size: cover;
  background-position: center;
  cursor: pointer;
}

.date {
  width: 100%;
  text-align: center;
  margin-top: 40px;
  color: #ccc;
  font-size: 14px;
}
</style>