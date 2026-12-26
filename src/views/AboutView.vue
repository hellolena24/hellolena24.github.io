<script setup>
import {profile,experience} from '../data/content'
</script>
<template><section class="container page"><p class="eyebrow">ABOUT</p><h1>Hi, I’m Lena.</h1><p class="lead">{{profile.intro}}</p><h2>職涯經歷</h2><div class="timeline"><article v-for="e in experience" :key="e.join()"><span>{{e[0]}}</span><div><strong>{{e[1]}}</strong><p>{{e[2]}}</p></div></article></div></section></template>
