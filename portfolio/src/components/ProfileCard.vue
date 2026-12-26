<script setup>
// 父層以 props 提供個人介紹資料。
defineProps({profile:{type:Object,required:true}})
</script>
<template><section class="hero container"><div><p class="eyebrow">{{profile.position}}</p><h1>讓想法成為<br><em>有價值的產品。</em></h1><p class="lead">{{profile.intro}}</p><div class="hero-actions"><RouterLink class="primary" to="/projects">探索精選作品 <span>↗</span></RouterLink><RouterLink class="secondary" to="/about">認識我</RouterLink></div></div><aside class="identity"><div class="monogram">L<span>.</span></div><div><strong>{{profile.english}}</strong><p>{{profile.name}} · 台中</p></div><div class="identity-note">產品規劃 / 系統企劃 / UI/UX</div></aside></section></template>
