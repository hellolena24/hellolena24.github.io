<script setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import ProjectDetail from '../components/ProjectDetail.vue'
import {projects} from '../data/content'
const route=useRoute()
// 讀取 URL 中的動態路徑參數，再取得相對應資料。
const project=computed(()=>projects.find(p=>p.id===route.params.id))
</script>
<template><div class="container page"><RouterLink class="text-button back" to="/projects">← 返回作品列表</RouterLink><ProjectDetail v-if="project" :project="project"/><section v-else><h1>找不到此作品</h1><p>請回到作品列表選擇其他專案。</p></section></div></template>
