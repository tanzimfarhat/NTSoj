<script setup>
import { reactive, computed, watch, ref } from 'vue'
import ProblemFilters from '../components/ProblemFilters.vue'
import ProblemTable from '../components/ProblemTable.vue'
import { problems, topics } from '../data/problems'
const PER = 10
const defaults = () => ({ query: '', difficulty: 'All', topic: 'All', status: 'All', sort: 'id' })
const filters = reactive(defaults()), page = ref(1)
const reset = () => Object.assign(filters, defaults())
const rank = { Easy: 1, Medium: 2, Hard: 3 }
const result = computed(() => {
  const q = filters.query.trim().toLowerCase()
  const r = problems.filter(p => (!q || String(p.id).includes(q) || p.title.toLowerCase().includes(q))
    && (filters.difficulty === 'All' || p.difficulty === filters.difficulty)
    && (filters.topic === 'All' || p.tags.includes(filters.topic))
    && (filters.status === 'All' || p.status === filters.status))
  const s = { id: (a, b) => a.id - b.id, difficulty: (a, b) => rank[a.difficulty] - rank[b.difficulty], most: (a, b) => b.solved - a.solved, least: (a, b) => a.solved - b.solved }
  return r.sort(s[filters.sort])
})
const pages = computed(() => Math.max(1, Math.ceil(result.value.length / PER)))
const shown = computed(() => result.value.slice((page.value - 1) * PER, page.value * PER))
watch(filters, () => (page.value = 1))
const stats = computed(() => [['Total Problems', problems.length], ['Solved Problems', problems.filter(p => p.status === 'Solved').length], ['Available Topics', topics.length]])
</script>
<template>
  <div class="container wrap">
    <header class="reveal"><h1>Problemset</h1><p>Explore problems, challenge yourself, and improve your competitive programming skills.</p>
      <div class="stats"><div v-for="[l, v] in stats" :key="l" class="card"><b>{{ v }}</b><span>{{ l }}</span></div></div></header>
    <div class="reveal" style="--d:.1s"><ProblemFilters v-model="filters" @reset="reset" /></div>
    <p class="count" aria-live="polite">{{ result.length }} problem{{ result.length === 1 ? '' : 's' }} found</p>
    <div class="reveal" style="--d:.15s"><ProblemTable :problems="shown"><button class="btn btn-primary" @click="reset">Reset Filters</button></ProblemTable></div>
    <nav v-if="pages > 1" class="pg" aria-label="Pagination">
      <button class="btn btn-outline" :disabled="page === 1" @click="page--">Prev</button>
      <button v-for="n in pages" :key="n" class="btn" :class="n === page ? 'btn-primary' : 'btn-outline'" :aria-current="n === page" @click="page = n">{{ n }}</button>
      <button class="btn btn-outline" :disabled="page === pages" @click="page++">Next</button>
    </nav>
  </div>
</template>
<style scoped>
.wrap{padding-top:var(--s3);display:grid;gap:var(--s2)}h1{color:var(--navy);font-size:1.9rem}header p{color:var(--muted)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:var(--s2);margin-top:var(--s2)}
.stats .card{padding:.8rem 1.2rem;display:grid}.stats b{font-size:1.5rem;color:var(--blue)}.stats span{font-size:.8rem;color:var(--muted)}
.count{font-size:.88rem;color:var(--muted)}.pg{display:flex;gap:.4rem;justify-content:center;flex-wrap:wrap}.pg .btn:disabled{opacity:.45;cursor:not-allowed}
</style>
