<script setup>
import AboutSection from '../components/AboutSection.vue'
import MemberSection from '../components/MemberSection.vue';
import PartnerSection from './PartnerSection.vue';
import FooterBar from './FooterBar.vue';
</script>

<template>
  <AboutSection />
  <MemberSection />
  <PartnerSection />
  <div class="footer">
    <FooterBar></FooterBar>
  </div>
</template>

<style scoped>
.footer {
  margin-top: 100px;
  background-color: #ffffff;
}
</style>
