<script setup>
defineProps({skill:{type:Object,required:true}})
</script>
<template><article class="skill"><h3>{{skill.title}}</h3><p>{{skill.desc}}</p><span class="proof">實作佐證：{{skill.proof}}</span></article></template>
