<script setup>
defineProps({project:{type:Object,required:true},favorite:Boolean})
// 子組件只能發出事件，不負責路由跳轉，也不修改父層的收藏狀態。
const emit=defineEmits(['view-detail','toggle-favorite'])
</script>
<template><article class="project-card"><div :class="['cover',project.theme]"><span class="cover-category">{{project.category}}</span><div class="cover-mark"><span>{{project.number}}</span>{{project.headline}}</div><span class="cover-caption">專案概覽・自製示意</span></div><div class="project-body"><div class="project-meta"><span>{{project.status}}</span><button type="button" class="favorite" :aria-label="favorite?'取消收藏 '+project.title:'收藏 '+project.title" :aria-pressed="favorite" @click="emit('toggle-favorite',project.id)">{{favorite?'♥':'♡'}}</button></div><h3>{{project.title}}</h3><p>{{project.intro}}</p><div class="tags"><span v-for="t in project.tags" :key="t">{{t}}</span></div><button type="button" class="text-button" @click="emit('view-detail',project.id)">查看作品 <span>↗</span></button></div></article></template>
