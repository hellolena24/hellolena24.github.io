import {ref,watch} from 'vue'
const valid=()=>{try{const x=JSON.parse(localStorage.getItem('lena-favorites')||'[]');return Array.isArray(x)?[...new Set(x.filter(v=>typeof v==='string'))]:[]}catch{return[]}}
const favorites=ref(valid())
watch(favorites,v=>{try{localStorage.setItem('lena-favorites',JSON.stringify(v))}catch{}},{deep:true})
export function useFavorites(){function toggle(id){favorites.value=favorites.value.includes(id)?favorites.value.filter(x=>x!==id):[...favorites.value,id]}return{favorites,toggle}}
