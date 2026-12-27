<script setup>
import { Search, RotateCcw } from 'lucide-vue-next'
import { topics } from '../data/problems'
const f = defineModel({ type: Object, required: true })
defineEmits(['reset'])
</script>
<template>
  <form class="card fl" role="search" @submit.prevent @reset.prevent="$emit('reset')">
    <label class="search"><span class="sr">Search problems</span><Search :size="16" /><input v-model="f.query" type="search" placeholder="Search by ID or title..." /></label>
    <label><span>Difficulty</span><select v-model="f.difficulty"><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
    <label><span>Topic</span><select v-model="f.topic"><option>All</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
    <label><span>Status</span><select v-model="f.status"><option>All</option><option>Solved</option><option>Attempted</option><option>Unsolved</option></select></label>
    <label><span>Sort by</span><select v-model="f.sort"><option value="id">Problem ID</option><option value="difficulty">Difficulty</option><option value="most">Most Solved</option><option value="least">Least Solved</option></select></label>
    <button type="reset" class="btn btn-outline"><RotateCcw :size="15" />Reset Filters</button>
  </form>
</template>
<style scoped>
.fl{display:flex;flex-wrap:wrap;gap:.8rem;align-items:flex-end;padding:var(--s2)}
label{display:grid;gap:.25rem;font-size:.75rem;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
select,input{height:38px;border:1px solid var(--border);border-radius:6px;padding:0 .7rem;background:#fff;color:var(--text);font-size:.9rem;transition:border-color .2s,box-shadow .2s}
select:hover,input:hover{border-color:var(--blue)}select:focus,input:focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-l)}
.search{flex:1 1 240px;position:relative}.search svg{position:absolute;left:.7rem;bottom:11px;color:var(--muted)}.search input{padding-left:2.1rem;width:100%}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media(max-width:600px){label:not(.search){flex:1 1 45%}select{width:100%}}
</style>
