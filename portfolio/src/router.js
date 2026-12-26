import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import SkillsView from './views/SkillsView.vue'
import ProjectsView from './views/ProjectsView.vue'
import ProjectDetailView from './views/ProjectDetailView.vue'
import AboutView from './views/AboutView.vue'
import PlaygroundView from './views/PlaygroundView.vue'
import ResumeView from './views/ResumeView.vue'
// Hash 路由讓 GitHub Pages 重新整理詳細頁時仍能正確載入首頁檔案。
export default createRouter({history:createWebHashHistory(),routes:[
{path:'/',component:HomeView},{path:'/skills',component:SkillsView},{path:'/projects',component:ProjectsView},{path:'/projects/:id',component:ProjectDetailView},{path:'/about',component:AboutView},{path:'/playground',component:PlaygroundView},{path:'/resume',component:ResumeView},
{path:'/:pathMatch(.*)*',redirect:'/'}],scrollBehavior:()=>({top:0})})
