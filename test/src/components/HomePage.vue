<template>
  <div class="hom-page">
    <div class="home-page-head">
      <NavBar class="head"/>
    </div>
    <div class="home-page-m">
      <div class="banner-content">
        <h1>Brand Design & Cultural Innovation</h1>
        <img src="../assets/Home/button.png" alt="banner button">
      </div>
      <div class="content">
        <h3>Profile</h3>
        <div class="picture-container">
          <img class="picture1" src="../assets/Home/pic.png" alt="profile picture 1">
          <img class="picture2" src="../assets/Home/content.png" alt="profile picture 2">
        </div>
      </div>
      <div class="about-section">
        <div class="title">
          <h2 class="big-title">About Us</h2>
        </div>
        <div class="card advancing-card">
          <img src="../assets/Home/advance.png" alt="advancing card">
        </div>
        <img class="decorate1" src="../assets/Home/decorate1.png" alt="decoration 1">
        <img class="decorate2" src="../assets/Home/decorate2.png" alt="decoration 2">
        <div class="card innovating-card">
          <img src="../assets/Home/innovating.png" alt="innovating card">
        </div>
        <img class="decorate3" src="../assets/Home/decorate3.png" alt="decoration 3">
        <img class="decorate4" src="../assets/Home/decorate4.png" alt="decoration 4">
        <img class="decorate5" src="../assets/Home/decorate5.png" alt="decoration 5">
        <div class="card collaborating-card">
          <img src="../assets/Home/collaborating.png" alt="collaborating card">
        </div>
        <img class="decorate6" src="../assets/Home/decorate6.png" alt="decoration 6">
        <img class="decorate7" src="../assets/Home/decorate7.png" alt="decoration 7">
      </div>
      <div class="view">
        <div class="core-server">
          <h3>Core Serves</h3>
        </div>
        <div class="view-card"> 
          <img class="our-view" src="../assets/Home/view.png" alt="our view">
        </div>
      </div>
      <div class="design">
        <div class="design-text">
          <p class="service-title">Service</p>
          <h2 class="design-title">{{ designTitles[currentIndex][0] }}</h2>
          <p class="subtitle">{{ designTitles[currentIndex][1] }}</p>
          <p class="desc">{{ designTitles[currentIndex][2] }}</p>
          <div class="read-more">
            <img src="../assets/Home/arrow.png" alt="arrow">
          </div>
        </div>
        <div class="design-images">
          <!-- 设计图片带透明覆盖层 -->
          <div 
            v-for="(img, index) in designImgs" 
            :key="index" 
            class="design-img-container"
            :style="{ 
              zIndex: currentIndex === index ? 10 : (designImgs.length - index), 
              position: 'absolute', 
              top: `calc(50px + ${index * 50}px)`,  
              left: `calc(100px + ${index * 70}px)`,
              width: '316px',  
              height: '316px',
              cursor: 'pointer'
            }"
            @click="handleImgClick(index)"
          >
            <img 
              :src="img" 
              alt="design" 
              class="design-img"
              :class="{ active: currentIndex === index }"
              :style="{ 
                opacity: '1',
                width: '100%',  
                height: '100%',
                objectFit: 'cover',
                filter: 'opacity(1)',
                transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }"
            />
            <!-- 透明覆盖层 - 只在未选中时显示 -->
            <div 
              v-if="currentIndex !== index"
              class="image-overlay"
              :style="{
                position: 'absolute',
                top: '20px',
                left: '23px',
                width: '80%',
                height: '80%',
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                borderRadius: '40px',
                scale: '1.03',
                transition: 'all 0.5s ease',
                zIndex: 11
              }"
            ></div>
          </div>
          
          <div class="switch-tip" v-if="currentIndex === -1">Click to expand</div>
        </div>
      </div>
      <div class="enterprise">
        <p class="our-works">Our Works</p>
        <img src="../assets/Home/competition.png" alt="competition">
        <p class="partnership">Partnership</p>
      </div>
      <div class="tail">
        <div class="tail-logo">
          <img src="../assets/Home/taillogo.png" alt="tail logo">
        </div>
        <div class="tail-div">
          <p class="tail-p">Cooperative Partner</p>
        </div>
        <p>合作伙伴</p>
        <div class="tail-image">
          <img src="../assets/Home/partner.png" alt="partner">
        </div>
      </div>
    </div>
    <div class="Footer">
      <FooterBar></FooterBar>
    </div>
  </div>
</template>

<script setup>
import NavBar from './nav-bar.vue';
import { ref } from 'vue';
import FooterBar from './FooterBar.vue'

const designImgs = ref([
  require('@/assets/Home/design1.png'),
  require('@/assets/Home/design3.png'),
  require('@/assets/Home/design4.png'),
  require('@/assets/Home/design5.png'),
  require('@/assets/Home/design2.png')
]);
const designTitles = ref([
  ["Brand Design Services","品牌化设计与管理研究室","为各类企业提供全面的品牌设计服务，包括品牌策划、视觉识别系统设计(VI设计)、品牌宣传物料设计等，帮助企业构建独特的品牌形象。"],
  ["Digital Interaction & Multimedia Design","数字交互与多媒体设计研究室","利用数字技术和交互设计手段，为企业设计开发多媒体展示、网站、APP等数字平台，提升品牌与用户的互动体验。"], 
  ["AIGC & Creative Product Development","AIGC数字计算与设计研究室","探索AIGC（人工智能生成内容）在设计领域的应用，结合文创产品开发，创造具有前瞻性和创新性的设计作品。"],
  ["Game Animation & Virtual Character Design","游戏动画与虚拟形象设计研究室","根据受众需求，设计独特的IP形象，塑造鲜明个性及互动玩法，将形象进入大众视野，融入大众生活，传递品牌价值观。"],
  ["Cultural IP & Product Design","数字交互与多媒体设计研究室","结合中国传统文化元素，开发具有文化IP价值的产品设计，包括文化创意产品、旅游纪念品、数字文创产品等，推动文 化传承与创新。"]
]);

const currentIndex = ref(0);  

const handleImgClick = (index) => {
  currentIndex.value = index;  
};
</script>

<style scoped>
.home-page-head {
  width: 100%;
  aspect-ratio: 16 / 9; 
  overflow-x: hidden;
  background-image: url('../assets/Home/background.png');
  background-size: 100%; 
  background-repeat: no-repeat;
}

.home-page-m{
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  border-radius: 0 0 90px 0;
}

.banner-content {
  height: 20%;
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center; 
}

.banner-content h1 {
  font-size: 48px;
  font-weight: bold;
  margin: 0; 
}
.banner-content img {
  position: absolute;   
  right: 50px;          
  top: 65%;             
  transform: translateY(-50%); 
}
.home-page-m .content{
  height: 50%;
  width: 100%;
  margin: 0 50px;
}
.content h3{
  color: #D81918
}
.picture-container {
  width: 100%;
  height: 70%;
  display: flex; 
  justify-content: space-between;
  padding: 0 16%;
  box-sizing: border-box;
}

.picture-container .picture1 {
  height: 100%;
  margin-top: 3%; 
}

.picture-container .picture2 {
  height: 100%;
  margin-top: 3%; 
}
.about-section {
  position: relative;
  width: 100%;
  height: 2655px; 
  background-color: #fbf8ee;
  z-index: 1; 
}

.big-title {
  font-size: 190px; 
  font-weight: 500;
  color: rgba(251, 248, 238, 0.8); 
  letter-spacing: 10px; 
  margin: 0; 
  line-height: 1; 
  position: relative; 
  bottom: -40px;  
  left: 40%;
}
.title{
  background-color: #ffffff;
  position: relative;
  z-index: 2;
  border-radius: 0 0 100px 0;
  padding: 20px 0; 
}
.advancing-card {
  position: relative; 
  width: 900px; 
  display: flex;
  top: -200px; 
  z-index: 3;
}
.advancing-card img{
  width: 100%; 
}
.about-section .decorate1{
  position: absolute;
  right: 260px; 
  top: 230px; 
  z-index: 2;
  width: 400px; 
  height: auto;
}
.about-section .decorate2{
  position: absolute;
  right: 260px; 
  top: 300px; 
  z-index: 1;
  width: 400px; 
  height: auto;
}
.innovating-card{
  position: absolute; 
  width: 900px; 
  display: flex;
  top: 1000px; 
  right: 100px;
  z-index: 3;
}
.innovating-card img{
  width: 100%;
}
.about-section .decorate3{
  position: absolute;
  top: 1000px;
  left: 100px;
}
.decorate4{
  width: 800px;
}
.decorate5{
  position: absolute;
  left: 400px;
}
.collaborating-card{
  position: absolute; 
  width: 900px; 
  display: flex;
  top: 1900px; 
  left: 300px;
  z-index: 3;
}
.collaborating-card img{
  width: 100%;
}
.decorate6{
  position: absolute;
  top: 1950px;
  right: 0px;
  width: 500px;
}
.decorate7{
  position: absolute;
  top: 1950px;
  right: 0px;
  width: 450px;
}
.view {
  width: 100%;
  height: 700px;
  background-color: #F6EFDD;
}
.core-server {

  height: 45%; 
  background-color: #fbf8ee;
  border-radius: 0 0 150px 150px;
  display: flex;
  align-items: flex-end; 
  justify-content: center; 
}

.core-server h3 {
  position: relative;
  font-weight: 500;
  color: #F6EFDD; 
  font-size: 240px;
  letter-spacing: 10px; 
  margin: 0; 
  line-height: 1; 
  bottom: -19px;
}
.view-card{
  width: 1150px;
  position: relative;
  top:-30%;
  left:17%;
  z-index: 3;
}
.our-view {
  width: 100%;
  height: auto;
  object-fit: cover; 
}
.design {
  height: 1000px;
  border-radius: 100px;
  background-color: #FFFFFF; 
  z-index: 2;
  display: flex; 
  align-items: center; 
  padding: 0 100px; 
  box-sizing: border-box;
  margin-top: -10%; 
}
.design-text {
  width: 50%;
  height: 50%;
  padding: 100px; 
}
.service-title {
  color: #D81918;
  font-weight: bold;
  margin: 0 0 10px 0;
}
.design-title {
  font-size: 48px;
  font-weight: bold;
  color: #333;
  margin: 0 0 0 0;
}
.subtitle {
  color: #999;
  margin: 0 0 30px 0;
}
.desc {
  color: #666;
  line-height: 1.8;
  margin: 0 0 40px 0;
}
.read-more{
  margin: 90px;
  width: 200px;
  height: auto;
}
.read-more img {
  width: 100%;
  height: auto;
}


.design-img {
  width: 60%;
  height: auto;
  transition: all 0.3s ease;
  cursor: pointer;
}
.design-images {
  width: 60%; 
  position: relative;
  display: flex;
  justify-content: flex-end; 
  align-items: flex-end; 
  top: 120px;
  height: 600px; 
  overflow: visible; 
  padding: 50px 0 0 0; 
  background-color: #FFFFFF;
}

.switch-tip {
  position: absolute;
  top: 10%;
  right: 0;
  color: #999;
  font-size: 18px;
}
.design-img:hover,
.design-img.active {
  scale: 1.03; 
}

/* 设计图片容器样式 */
.design-img-container {
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.design-img-container:hover {
  transform: scale(1.03);
}

.enterprise{
  height: 1500px;
  background-color: #F2F2F7;
  border-radius:100px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.our-works{
  font-weight: 500;
  color: #FFFFFF; 
  font-size: 240px;
  letter-spacing: -5%; 
  margin: 0; 
  line-height: 1; 
  position: absolute;
  top: -45px;
  left: 0;
}

.partnership{
  font-weight: 500;
  color: #FFFFFF; 
  font-size: 240px;
  letter-spacing: -5%; 
  margin: 0; 
  line-height: 1; 
  position: absolute;
  bottom: -20px; 
  left: 50%; 
  transform: translateX(-50%); 
}
.design-images {
  position: relative;
  overflow: hidden;
}
.tail {
  width: 100%;
  height: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center; 
  padding: 80px;
  margin: 0px;
}
.tail .taillogo {
  height: 80px; 
  max-height: 200px;
}
.tail .tail-p {
  font-family: 'Poppins', sans-serif; 
  font-weight: 500; 
  font-style: medium; 
  font-size: 64px; 
  line-height: 100%; 
  letter-spacing: 5%; 
  margin-top: 30px;
  margin-bottom: 20px;
  color: #000000;
}
.tail p {
  font-family: "Source Han Sans CN", sans-serif; 
  font-weight: 500;        
  font-style: normal;       
  font-size: 20px;          
  line-height: 100%;        
  letter-spacing: 0.05em;   
  color: #A6A6A6;
  margin-bottom: 30px;
}

.Footer {
  width: 100%;
  height: auto;
  z-index: 10;
}
</style>
