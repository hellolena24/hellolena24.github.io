<script setup>
import NavBar from './components/NavBar.vue'
import { RouterView } from 'vue-router'
function skip(){const main=document.getElementById('main'); main?.focus(); main?.scrollIntoView()}
</script>
<template><a class="skip" href="#main" @click.prevent="skip">跳至主要內容</a><NavBar/><main id="main" tabindex="-1"><RouterView/></main><footer class="container footer"><span>© 2026 Lena Chiang</span><a href="https://github.com/hellolena24" target="_blank" rel="noopener">GitHub ↗</a></footer></template>
