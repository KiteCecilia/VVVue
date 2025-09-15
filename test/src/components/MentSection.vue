<template>
    <div class="section">
        <!-- SVG滤镜定义 -->
        <svg style="position: absolute; width: 0; height: 0;">
            <defs>
                <filter id="gradient-filter">
                    <feColorMatrix type="matrix" values="0 0 0 0 1
                                                         0 0 0 0 0.3
                                                         0 0 0 0 0
                                                         0 0 0 1 0"/>
                </filter>
            </defs>
        </svg>
        
        <div class="top" style="position: relative; display: flex; align-items: center; justify-content: center;">
            <img src="/icon1.png" alt="左侧图标" style="width: 30px; height: 30px; margin-right: 0px;" />
            <h1>素材巧变，创意无限 </h1>
            <img src="/icon2.png" alt="右侧图标" style="width: 30px; height: 30px; margin-top: 200px;" />
        </div>

        <div class="top">
            <h2>中国文化识别库——用七巧板探索中国文化</h2>
        </div>

        <!-- 5张图片按钮 -->
        <div class="image-buttons">
            <div 
                v-for="(item, index) in imageButtons" 
                :key="index"
                class="button-container"
            >
                <div 
                    class="image-button"
                    :class="{ active: activeIndex === index }"
                    @click="selectImageGroup(index)"
                >
                    <!-- 背景图片 -->
                    <img 
                        :src="item.src" 
                        :alt="item.alt"
                        class="button-background"
                    />
                    <!-- 图标图片 -->
                    <img 
                        :src="activeIndex === index ? item.alterIcon : item.iconSrc" 
                        :alt="item.alt + ' 图标'"
                        class="button-icon"
                    />
                </div>
                <!-- 文字描述 -->
                <div class="button-text">{{ item.alt }}</div>
            </div>
        </div>

        <!-- 图片组展示区域 -->
        <div class="image-group-container" v-if="activeIndex !== null && currentImageGroup.length > 0">
            <div class="image-group" :class="{ 'grid-layout': activeIndex === 1 || activeIndex === 2 || activeIndex === 3 }">
                <div 
                    v-for="(image, index) in currentImageGroup" 
                    :key="index"
                    class="group-image-wrapper"
                    :class="{ 'with-background': image.backgroundSrc }"
                >
                    <!-- 如果有背景图片，先显示背景 -->
                    <img 
                        v-if="image.backgroundSrc"
                        :src="image.backgroundSrc" 
                        :alt="'背景-' + image.alt"
                        class="group-background"
                    />
                    <!-- 前景图片 -->
                    <img 
                        :src="image.src" 
                        :alt="image.alt"
                        class="group-image"
                        :class="{ 'overlay-image': image.backgroundSrc }"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 定义图片类型（JS注释，无类型约束）

// 响应式数据 - 默认选中第一组（精选）
const activeIndex = ref(0)

// 5个图片按钮数据
const imageButtons = ref([
    { src: '/mentback.png', alt: '精选', iconSrc: '/button/jx.png', alterIcon: '/button/jx_alter.png' },
    { src: '/mentback.png', alt: '七巧板', iconSrc: '/button/qqb.png', alterIcon: '/button/qqb_alter.png' },
    { src: '/mentback.png', alt: '基础元素', iconSrc: '/button/jc.png', alterIcon: '/button/jc_alter.png' },
    { src: '/mentback.png', alt: '复合元素', iconSrc: '/button/f.png', alterIcon: '/button/f_alter.png' },
    { src: '/mentback.png', alt: '完整场景', iconSrc: '/button/w.png', alterIcon: '/button/w_alter.png' }
])

// 5个图片组数据
const imageGroups = ref([
    // 第一组图片
    Array.from({ length: 24 }, (_, i) => ({
        src: `/group1/${i + 1}.png`,
        alt: `图片组1-${i + 1}`
    })),
    // 第二组图片
    Array.from({ length: 15 }, (_, i) => ({
        src: `/group2/${i + 1}.png`,
        alt: `图片组2-${i + 1}`,
        backgroundSrc: '/group2/back.png'
    })),
    // 第三组图片
    Array.from({ length: 39 }, (_, i) => ({
        src: `/group3/${i + 1}.png`,
        alt: `图片组3-${i + 1}`,
        backgroundSrc: '/group3/back.png'
    })),
    // 第四组图片
    Array.from({ length: 34 }, (_, i) => ({
        src: `/group4/${i + 1}.png`,
        alt: `图片组4-${i + 1}`,
        backgroundSrc: '/group4/back.png'
    })),
    // 第五组图片
    Array.from({ length: 37 }, (_, i) => {
        const index = i + 1;
        const extension = index === 38 ? 'jpg' : 'png';
        return {
            src: `/group5/${index}.${extension}`,
            alt: `图片组5-${index}`
        };
    })
])

// 计算当前选中的图片组
const currentImageGroup = computed(() => {
    return activeIndex.value !== null ? imageGroups.value[activeIndex.value] : []
})

// 选择图片组的方法
const selectImageGroup = (index) => {
    activeIndex.value = index
}
</script>

<style scoped>
.section {
    /* 防止背景图片重复 */
    background-color: #F2F2F7;
    /* width: 100%; */
}

.top {
    display: flex;
    justify-content: center;
    align-items: center;
}

.top h1 {
    font-weight: 500;
    font-size: 48px;
    /* width: 471px; */
    /* height: auto; */
    background: linear-gradient(91.19deg, #FF0100 1.5%, #FF5100 26.12%, #FFA000 50.75%, #B9C727 75.37%, #0095FF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    /* text-align: center; */
    margin-top: 100px;
}

.top h2 {
    font-weight: 350;
    font-size: 20px;
    line-height: 100%;
    text-align: center;
    width: 408px;
    height: 40px;
    color: #A6A6A6;
}

/* 图片按钮容器 */
.image-buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 140px;
    margin: 60px 0 40px 0;
}

/* 按钮容器（包含按钮和文字） */
.button-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

/* 图片按钮样式 */
.image-button {
    position: relative;
    width: 60px;
    height: 60px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}

.image-button:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.image-button.active {
    border: 3px solid #FF5100;
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(255, 81, 0, 0.3);
}

/* 按钮背景图片 */
.button-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
}

/* 按钮图标 */
.button-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 40px;
    height: 40px;
    object-fit: contain;
    z-index: 2;
    transition: all 0.3s ease;
}

.button-icon::before {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.3s ease;
}

/* 激活状态下的图标渐变色效果 */


/* 按钮文字样式 */
.button-text {
    font-size: 14px;
    font-weight: 500;
    color: #666;
    text-align: center;
    transition: all 0.3s ease;
    white-space: nowrap;
}

/* 激活状态下的文字样式 */


/* 图片组容器 */
.image-group-container {
    display: flex;
    justify-content: center;
    margin-top: 40px;
    padding-bottom: 60px;
}



.image-group {
    column-count: 4;
    column-gap: 0px;
    max-width: 650px;
    width: 100%;
    margin: 0 auto;
}

.image-group.grid-layout {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 36px 22px;
    column-count: unset;
    max-width: 650px;
    width: 100%;
    align-items: start;
}

/* 网格布局：所有组图片每行4张 */

.group-image-wrapper {
    break-inside: avoid;
    margin-bottom: 21px;
    width: 100%;
    position: relative;
    display: block;
    transition: transform 0.3s ease;
}
.image-group.grid-layout .group-image-wrapper {
    break-inside: unset;
    margin-bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* 图片组包装器 */
.group-image-wrapper {
    position: relative;
    display: inline-block;
    transition: transform 0.3s ease;
}

.group-image-wrapper:hover {
    transform: scale(1.05);
}

/* 图片组中的图片样式 */
.group-image {
    width: 343px;
    max-width: 150px;
    height: 100%;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    display: block;
    margin-left: auto;
    margin-right: auto;
}

/* 背景图片样式 */
.group-background {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 150px;
    height: 150px;
    object-fit: cover;
    border-radius: 12px;
    z-index: 1;
}

/* 前景图片（叠加在背景上） */
.overlay-image {
    position: relative;
    z-index: 2;
    width: 80%;
    max-width: 120px;
    height: 120px;
    object-fit: contain;
    margin: 12px auto 0 auto;
    background: transparent;
    box-shadow: none;
    display: block;
}
</style>