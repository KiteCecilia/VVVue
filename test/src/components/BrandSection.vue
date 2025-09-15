
<script setup>
import { ref } from 'vue';
const activeBar = ref(1);
const handleBarClick = (idx) => {
    activeBar.value = idx;
};
</script>

<template>

    <div class="brand-row">
        <div class="brand-item" @click="handleBarClick(1)" style="cursor:pointer;">
            <img src="/brandback1.png" class="brand-back" alt="background1" />
            <img src="/brand1.png" class="brand-img" alt="brand1" />
        </div>
        <div class="brand-item" @click="handleBarClick(2)" style="cursor:pointer;">
            <img src="/brandback2.png" class="brand-back" alt="background2" />
            <img src="/brand2.png" class="brand-img" alt="brand2" />
        </div>
        <div class="brand-item" @click="handleBarClick(3)" style="cursor:pointer;">
            <img src="/brandback3.png" class="brand-back" alt="background3" />
            <img src="/brand3.png" class="brand-img" alt="brand3" />
        </div>
        <div class="brand-item" @click="handleBarClick(4)" style="cursor:pointer;">
            <img src="/brandback4.png" class="brand-back" alt="background4" />
            <img src="/brand4.png" class="brand-img" alt="brand4" />
        </div>
        <div class="brand-item" @click="handleBarClick(5)" style="cursor:pointer;">
            <img src="/brandback5.png" class="brand-back" alt="background5" />
            <img src="/brand5.png" class="brand-img" alt="brand5" />
        </div>
    </div>


    <div style="display: flex; justify-content: center;">
        <img v-if="activeBar === 1" src="/bar1.png" style="width: 376px; height: auto; margin-top: 50px;" />
        <img v-if="activeBar === 2" src="/bar2.png" style="width: 376px; height: auto; margin-top: 50px;" />
        <img v-if="activeBar === 3" src="/bar3.png" style="width: 376px; height: auto; margin-top: 50px;" />
        <img v-if="activeBar === 4" src="/bar4.png" style="width: 376px; height: auto; margin-top: 50px;" />
        <img v-if="activeBar === 5" src="/bar5.png" style="width: 376px; height: auto; margin-top: 50px;" />
    </div>

    <div v-if="activeBar === 1"
        style="
            font-family: Poppins;
            font-weight: 500;
            font-style: Medium;
            font-size: 64px;
            line-height: 100%;
            letter-spacing: 0%;
            width: 583px;
            height: 120px;
            margin-top: 100px;
            color: #000000;
            margin-left: 180px;
        "
    >
        Brand Design
    </div>
    <div v-if="activeBar === 1"
        style="
            font-family: Source Han Sans CN;
            font-weight: 350;
            font-style: Normal;
            font-size: 18px;
            line-height: 200%;
            letter-spacing: 0%;
            width: 1435px;
            height: 80px;
            margin-left: 180px;
        "
    >
        品牌化设计与管理研究室 <br />
        为各类企业提供全面的品牌设计服务，包括品牌策划、视觉识别系统设计(VI设计)、品牌宣传物料设计等，帮助企业构建独特的品牌形象。
    </div>
    <div v-if="activeBar === 2"
        style="
            font-family: Poppins;
            font-weight: 500;
            font-style: Medium;
            font-size: 64px;
            line-height: 100%;
            letter-spacing: 0%;
            width: 100%;
            height: 120px;
            margin-top: 100px;
            color: #000000;
            margin-left: 180px;
        "
    >
        Cultural IP & Product Design
    </div>
    <div v-if="activeBar === 2"
        style="
            font-family: Source Han Sans CN;
            font-weight: 350;
            font-style: Normal;
            font-size: 18px;
            line-height: 200%;
            letter-spacing: 0%;
            width: 1435px;
            height: 80px;
            margin-left: 180px;
        "
    >
            文化IP与产品设计研究室 <br />
            结合中国传统文化元素，开发具有文化IP价值的产品设计，包括文化创意产品、旅游纪念品、数字文创产品等，推动文 化传承与创新。
    </div>
    <div v-if="activeBar === 3"
        style="
            font-family: Poppins;
            font-weight: 500;
            font-style: Medium;
            font-size: 64px;
            line-height: 100%;
            letter-spacing: 0%;
            width: 100%;
            height: 120px;
            margin-top: 100px;
            color: #000000;
            margin-left: 180px;
        "
    >
        Digital Interaction & Multimedia Design
    </div>
    <div v-if="activeBar === 3"
        style="
            font-family: Source Han Sans CN;
            font-weight: 350;
            font-style: Normal;
            font-size: 18px;
            line-height: 200%;
            letter-spacing: 0%;
            width: 1435px;
            height: 80px;
            margin-left: 180px;
        "
    >
            数字交互与多媒体设计研究室 <br />
            利用数字技术和交互设计手段，为企业设计开发多媒体展示、网站、APP等数字平台，提升品牌与用户的互动体验。
    </div>
    <div v-if="activeBar === 4"
        style="
            font-family: Poppins;
            font-weight: 500;
            font-style: Medium;
            font-size: 64px;
            line-height: 100%;
            letter-spacing: 0%;
            width: 100%;
            height: 120px;
            margin-top: 100px;
            color: #000000;
            margin-left: 180px;
        "
    >
        AIGC & Creative Product Development
    </div>
    <div v-if="activeBar === 4"
        style="
            font-family: Source Han Sans CN;
            font-weight: 350;
            font-style: Normal;
            font-size: 18px;
            line-height: 200%;
            letter-spacing: 0%;
            width: 1435px;
            height: 80px;
            margin-left: 180px;
        "
    >
        AIGC数字计算与设计研究室 <br />
        探索AIGC（人工智能生成内容）在设计领域的应用，结合文创产品开发，创造具有前瞻性和创新性的设计作品。
    </div>
    <div v-if="activeBar === 5"
        style="
            font-family: Poppins;
            font-weight: 500;
            font-style: Medium;
            font-size: 64px;
            line-height: 100%;
            letter-spacing: 0%;
            width: 100%;
            height: 120px;
            margin-top: 100px;
            color: #000000;
            margin-left: 180px;
        "
    >
        Game Animation & Virtual Character Design
    </div>
    <div v-if="activeBar === 5"
        style="
            font-family: Source Han Sans CN;
            font-weight: 350;
            font-style: Normal;
            font-size: 18px;
            line-height: 200%;
            letter-spacing: 0%;
            width: 1435px;
            height: 80px;
            margin-left: 180px;
        "
    >
        游戏动画与虚拟形象设计研究室 <br />
        根据受众需求，设计独特的IP形象，塑造鲜明个性及互动玩法，将形象进入大众视野，融入大众生活，传递品牌价值观。
    </div>

    <div class="back">
    <div class="title">
        <div class="big-title">
            Services   
        </div>
    </div>
    </div>
</template>

<style scoped>

.brand-row {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-end;
    margin-top: 150px;
    gap: 50px;
    flex-wrap: wrap;
    width: 100%;
    max-width: 100vw;
    box-sizing: border-box;
}

.brand-item {
    position: relative;
    width: 220px;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.brand-back {
    width: 300px;
    height: auto;
    object-fit: contain;
    display: block;
}

.brand-img {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 200px;
    height: auto;
    transform: translate(-50%, -50%);
    object-fit: contain;
    pointer-events: none;
    z-index: 2;
}

.big-title {
    font-size: 300px; 
    font-weight: 500;
    color: #F2F2F7; 
    letter-spacing: 10px; 
    margin: 0 auto; 
    line-height: 1; 
    position: relative; 
    bottom: -50px;
    display: flex;
    justify-content: center;
    width: 100%;
}

.title{
  background-color: #ffffff;
  position: relative;
  z-index: 2;
  border-radius: 0 0 150px 0;
  padding: 20px 0; 
}

.back {
    background-color: #F2F2F7;
}

</style>

