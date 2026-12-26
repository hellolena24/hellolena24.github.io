<script setup>
import {computed,ref} from 'vue'
import {useRouter} from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'
import {projects} from '../data/content'
import {useFavorites} from '../favorites'
const router=useRouter()
const {favorites,toggle}=useFavorites()
const filter=ref('全部')
const categories=['全部',...new Set(projects.map(p=>p.category)),'已收藏']
const displayed=computed(()=>projects.filter(p=>filter.value==='全部'||(filter.value==='已收藏'?favorites.value.includes(p.id):p.category===filter.value)))
// 父層接收作品卡片 emits 傳出的 ID，執行路由跳轉。
function viewDetail(id){router.push('/projects/'+id)}
</script>
<template><section class="container page"><p class="eyebrow">PROJECTS</p><div class="section-head"><h1>精選作品</h1><span aria-live="polite">已收藏 {{favorites.length}} 個</span></div><div class="filters" role="group" aria-label="作品分類"><button v-for="c in categories" :key="c" :class="{selected:filter===c}" :aria-pressed="filter===c" @click="filter=c">{{c}}</button></div><div v-if="displayed.length" class="project-grid"><ProjectCard v-for="p in displayed" :key="p.id" :project="p" :favorite="favorites.includes(p.id)" @view-detail="viewDetail" @toggle-favorite="toggle"/></div><p v-else class="empty">目前沒有符合條件的作品。</p></section></template>
