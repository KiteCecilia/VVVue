<template>
  <div class="project-page">
    <div class="project-header">
      <div class="title-group">
        <p class="chinese-title">项目</p>
        <h1 class="english-title">Project</h1>
      </div>
      <p class="top-project">Top - Project</p>
    </div>
    <div class="back">
      <div class="wraper">
        <div class="content">
          <p class="cooperate">合作案例</p>
          <img src="../assets/Project/cooperation.png" alt="合作案例展示图">
        </div>
      </div>
    </div>
    <div class="project-content">
      <div class="work">
        <p class="our-works">Our Works</p>
        <p class="student">学员作品</p>
        <!-- 作品展示区 -->
        <div class="pieces">
          <div 
            v-for="(img, index) in piecesImgs" 
            :key="index" 
            class="piece-item"
          >
            <img 
              :src="img" 
              alt="学员作品图片" 
              class="pieces-img"
              @mouseenter="() => handleImgHover(index, true)"
              @mouseleave="() => handleImgHover(index, false)"
            >
          </div>
        </div>
      </div>
    </div>
    <div class="footer">
      <FooterBar></FooterBar>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FooterBar from './FooterBar.vue'

// 学员作品图片列表
const piecesImgs = ref([
  require('@/assets/Project/piece1.png'),
  require('@/assets/Project/piece2.png'),
  require('@/assets/Project/piece3.png'),
  require('@/assets/Project/piece4.png'),
  require('@/assets/Project/piece5.png'),
  require('@/assets/Project/piece6.png'),
  require('@/assets/Project/piece7.png'),
  require('@/assets/Project/piece8.png'),
  require('@/assets/Project/piece9.png'),
  require('@/assets/Project/piece10.png'),
]);

// 图片悬停效果
const handleImgHover = (index, isEnter) => {
  const img = document.querySelectorAll('.pieces-img')[index];
  if (img) {
    img.style.transform = isEnter ? 'scale(1.05)' : 'scale(1)';
  }
};
</script>

<style scoped>
.project-page {
  width: 100%;
  box-sizing: border-box;
  background-color: #F2F2F7;
}

.project-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 100%; 
  border-radius: 0 0 150px 0;
  background-color: #FFF;
  overflow: hidden; 
  position: relative;
  padding-bottom: 50px;
}

.title-group {
  width: 50%;
  display: flex;
  flex-direction: column; 
  padding: 10%;
  justify-content: center;
}

.chinese-title {
  font-size: 32px;
  color: #333;
  margin: 0;
  font-weight: 500;
}

.english-title {
  font-family: 'Poppins', sans-serif; 
  font-weight: 500; 
  font-style: normal; 
  font-size: 64px; 
  letter-spacing: 1%;
  margin: 10px 0 0 0;
}

.top-project {
  font-size: 14px;
  color: #999;
  margin: 0 11% 20px 0;
  align-self: flex-end;
}

.project-content {
  width: 100%;
  min-height: 1000px; 
  margin: 0 auto;
  line-height: 1.6;
  padding-top: 100px ;
  box-sizing: border-box;
  border-radius: 0 0 0 150px;
}

.cooperate{
  font-family: "Source Han Sans CN", sans-serif; 
  font-weight: 500; 
  font-style: normal; 
  font-size: 48px; 
  line-height: 100%; 
  letter-spacing: 5%;
  text-align: center; 
  margin: 0; 
}

.content {
  text-align: center;
}

.warper {
  background-color: #F2F2F7;
  position: relative;
  z-index: 2;
  border-radius: 0 0 150px 0;
  padding: 20px 0; 
}

.back {
  padding-top: 100px;
  /* background-color: #ffffff; */
}

.back img{
  width: 80%;
  padding-top: 100px;
}

.project-content img{
  width: 80%;
  padding-top: 100px;
}

.work{
  text-align: center;
  width: 100%;
  min-height: 1000px;
  background-color: #FFF;
  box-sizing: border-box; 
  position: relative; 
  padding: 50px 20px;
}

.work .our-works{
  font-family: 'Poppins', sans-serif; 
  font-weight: 500; 
  font-style: normal; 
  line-height: 100%; 
  letter-spacing: -5%;
  font-size: 170px; 
  position: relative;
  top: -86px;
  color: #F2F2F7; 
  margin-bottom: 100px;
}

.student{
  font-family: "Source Han Sans CN", sans-serif; 
  font-weight: 500; 
  font-style: normal; 
  font-size: 48px; 
  line-height: 100%; 
  letter-spacing: 5%; 
  text-align: center; 
  margin-bottom: 50px; 
}


.pieces {
  width: 100%;
  text-align: center;
  font-size: 0; 
  box-sizing: border-box;
}
.piece-item {
  display: inline-block; 
  background: #fff;
  overflow: hidden; 
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.piece-item:hover {
  transform: translateY(-5px);
}
.pieces-img {
  width: 343px; 
  height: auto; 
  vertical-align: middle; 
  transition: transform 0.3s ease;
}

.footer {
  background-color: #ffffff;
}
</style>
