<template>

  <div class="profile-page">
    <div class="profile-header">
      <div class="title-group">
        <p class="chinese-title">关于</p>
        <h1 class="english-title">Profile</h1>
      </div>
      <p class="top-profile">Top - Profile</p>
    </div>
    <div class="profile-content">
      <div class="content">
        <p>中国本土品牌设计研究所</p>
        <p>一个专注于品牌设计与文化创意的综合性研究机构</p>
        <p><br/></p>
        <p>研究所下设有品牌化设计与管理研究室</p>
        <p>文化IP与产品设计研究室</p>
        <p>数字交互与多媒体设计研究室</p>
        <p>游戏动画与虚拟形象设计研究室</p>
        <p>AIGC数字计算与设计研究室等研究方向。</p>
        <p><br/></p>
        <p>本所汇聚了一批国内外知名的教授专家和中青年学术骨干</p>
        <p>致力于深入挖掘并塑造符合中国本土文化的品牌形象</p>
        <p>通过独特的视觉语言传达中国文化的魅力。</p>
      </div>
      <div class="back">
        <div class="title">
          <div class="big-title">
              About Us
            </div>
        </div>
      </div>
    </div>
    <div class="profile-detail">
      <div class="logo-stack">
        <img src="/logoB.png" alt="logoB" class="logoB" />
        <img src="/logoR.png" alt="logoR" class="logoR" />
      </div>
      <h1 class="profile-team">何星池CLBD本土品牌设计工作室团队</h1>
      <h2 class="profile-desc">
        工作室是以何星池老师开创的大师班模式为中心所组建的设计团队，专注于本土品牌设计的创新与实践。<br/>
        工作室依托CLBD强大的学术资源和科研实力，结合暑期设计工作坊为各类企业提供全面的品牌整合服务， <br/>
        包括品牌策划、视觉识别系统设计、产品设计、融合设计。<br/>
      </h2>
      <h2 class="profile-desc">
        研究所名誉主任：Myoun Kim <br/>
        研究所名誉所长：王毅刚 <br/>
        研究所所长：林成 <br/>
        研究所副所长：何星池 <br/>
        研究所秘书长：陈林林 <br/>
        研究所委员长：杨超 <br/>
        研究所理事长：周逸煊 <br/>
        品牌化设计与管理研究室综合研究处长：李志明 <br/>
        文化IP与产品设计研究室综合研究处长：傅游磊 <br/>
        数字交互与多媒体设计研究室综合研究处长：段盛华 <br/>
        游戏动画与虚拟形象设计研究室综合研究处长：陈涤尘 <br/>
        AIGC数字计算与设计研究室综合研究处长：匡振中 <br/>
        AIGC数字计算与设计研究室综合研究副处长：葛瑞泉 <br/>
      </h2>
    </div>
  </div>
</template>

<script setup>
// Element Plus 已全局引入，无需再 import
</script>

<style scoped>
.profile-page {
  width: 100%;
  box-sizing: border-box;
  background-color: #F2F2F7;
}
.profile-header {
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
.top-profile {
  font-size: 14px;
  color: #999;
  margin: 0 11% 20px 0;
  align-self: flex-end;
}
.profile-content {
  width: 100%;
  /* min-height: 600px;  */
  margin: 0 auto;
  font-size: 20px;
  font-weight: 350;
  line-height: 1.6;
  background-color: #F2F2F7;
  padding-top: 100px ;
  box-sizing: border-box;
  border-radius: 0 0 0 150px;
  text-align: center;
}
.about-us-title {
  font-size: 300px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  color: #FFF;
  margin: 100px 0 0 0;
  text-align: center;
  letter-spacing: -3%;
}
.profile-detail {
  text-align: center;
  width: 100%;
  min-height: 600px;
  background-color: #FFF;
  box-sizing: border-box; 
  position: relative; 
  padding: 50px 20px;
  /* border-radius: 0 0 0 150px; */
}
.profile-logo {
  height: 60px;
  display: block;
  margin: 30px auto;
}

.logo-stack {
  position: relative;
  width: 57px;
  height: 60px;
  margin: 50px auto 0 auto;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}
.logoB {
  width: 57px;
  display: block;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
}
.logoR {
  width: 47.673px;
  display: block;
  position: absolute;
  left: 28px;
  top: -18px;
  z-index: 2;
}
.profile-team {
  font-size: 36px;
  text-align: center;
  margin: 0 auto 12px auto;
  padding: 12px;
}
.profile-desc {
  font-family: Source Han Sans CN;
  font-size: 20px;
  font-weight: 350;
  text-align: center;
  margin: 0 auto 24px auto;
  color: #001;
  line-height: 36px;
}
.big-title {
    font-size: 300px; 
    font-weight: 500;
    color: #ffffff; 
    margin: 0 auto; 
    line-height: 1; 
    position: relative; 
    bottom: -50px;
    display: flex;
    justify-content: center;
    width: 100%;
}

.title{
  background-color: #F2F2F7;
  position: relative;
  z-index: 2;
  border-radius: 0 0 150px 0;
  padding: 20px 0; 
}

.back {
    background-color: #ffffff;
}
</style>