<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
const open=ref(false)
const links=[['/','首頁'],['/projects','作品'],['/skills','技能'],['/playground','實驗室'],['/about','關於我'],['/resume','履歷']]
</script>
<template><header class="nav"><div class="container nav-inner"><RouterLink to="/" class="wordmark" @click="open=false">LENA<span>.</span></RouterLink><button class="menu" type="button" @click="open=!open" :aria-expanded="open" aria-controls="nav-items">選單</button><nav id="nav-items" :class="{open}" aria-label="主要導覽"><RouterLink v-for="[to,label] in links" :key="to" :to="to" @click="open=false">{{label}}</RouterLink></nav></div></header></template>
