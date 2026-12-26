<script setup>
import {experiments} from '../data/content'
</script>
<template><section class="container page"><p class="eyebrow">PLAYGROUND</p><h1>學習與實驗</h1><p class="lead">職訓期間的網頁互動及 JavaScript 實作。個別 Demo 連結待整理。</p><div class="skills-grid"><article v-for="x in experiments" :key="x" class="skill"><h3>{{x}}</h3><p>前端基礎與 AI 協作練習</p></article></div></section></template>
