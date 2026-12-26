<script setup>
import {useRouter} from 'vue-router'
import ProfileCard from '../components/ProfileCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import {profile,projects} from '../data/content'
import {useFavorites} from '../favorites'
const router=useRouter()
const {favorites,toggle}=useFavorites()
function view(id){router.push('/projects/'+id)}
</script>
<template><ProfileCard :profile="profile"/><section class="container evidence"><div><strong>120</strong><span>品牌門市規模 · 官網主責</span></div><div><strong>33</strong><span>營業據點 · 行銷規劃</span></div><div><strong>400h</strong><span>職訓總時數 · 進行中</span></div></section><section class="container section"><div class="section-head"><div><p class="eyebrow">SELECTED WORK</p><h2>從需求到實作</h2></div><RouterLink class="text-button" to="/projects">查看全部作品 ↗</RouterLink></div><div class="project-grid"><ProjectCard v-for="p in projects" :key="p.id" :project="p" :favorite="favorites.includes(p.id)" @view-detail="view" @toggle-favorite="toggle"/></div></section></template>
