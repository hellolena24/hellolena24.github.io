<script setup>
import SkillCard from '../components/SkillCard.vue'
import {skills} from '../data/content'
</script>
<template><section class="container page"><p class="eyebrow">CAPABILITIES</p><h1>我的專業能力</h1><div class="skills-grid"><SkillCard v-for="s in skills" :key="s.title" :skill="s"/></div></section></template>
