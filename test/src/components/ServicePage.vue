// src/views/Service.vue
<template>
    <SerSection />
    <BrandSection />
    <MentSection />
    <div class="footer">
        <FooterBar></FooterBar>
    </div>
</template>

<script setup>
import SerSection from './SerSection.vue';
import BrandSection from './BrandSection.vue';
import MentSection from './MentSection.vue';
import FooterBar from './FooterBar.vue';
</script>

<style scoped>
.footer{
    background-color: #F2F2F7;
}
</style>


