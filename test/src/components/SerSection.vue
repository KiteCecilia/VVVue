<template>
    <div class="service-page">
        <div class="service-header">
            <div class="title-group">
                <p class="chinese-title">服务</p>
                <h1 class="english-title">Service</h1>
            </div>
            <p class="top-service">Top - Service</p>
        </div>
        <!-- 可在此处添加后续内容区 -->
    </div>
</template>

<style scoped>
.service-page {
    width: 100%;
    box-sizing: border-box;
    background-color: #FFF;
}
.service-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    width: 100%; 
    border-radius: 0 0 150px 0;
    background-color: #F2F2F7;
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
.top-service {
    font-size: 14px;
    color: #999;
    margin: 0 11% 20px 0;
    align-self: flex-end;
}
</style>
