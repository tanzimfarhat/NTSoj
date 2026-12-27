<script setup>
import { CheckCircle2, CircleDot, Circle, SearchX } from 'lucide-vue-next'
defineProps({ problems: Array })
const dcls = { Easy: 'ok', Medium: 'warn', Hard: 'bad' }
const icon = { Solved: CheckCircle2, Attempted: CircleDot, Unsolved: Circle }
</script>
<template>
  <div class="card wrap">
    <table v-if="problems.length">
      <thead><tr><th>ID</th><th>Problem Name</th><th>Difficulty</th><th>Topics</th><th class="n">Solved By</th><th>Status</th></tr></thead>
      <tbody>
        <tr v-for="p in problems" :key="p.id">
          <td class="id">{{ p.id }}</td>
          <td><RouterLink :to="`/problem/${p.id}`" class="t">{{ p.title }}</RouterLink></td>
          <td><span class="badge" :class="dcls[p.difficulty]">{{ p.difficulty }}</span></td>
          <td><div class="tags"><span v-for="t in p.tags" :key="t">{{ t }}</span></div></td>
          <td class="n">{{ p.solved.toLocaleString() }}</td>
          <td><span class="st" :class="p.status"><component :is="icon[p.status]" :size="15" />{{ p.status }}</span></td>
        </tr>
      </tbody>
    </table>
    <div v-else class="empty"><SearchX :size="44" /><h3>No problems found</h3><p>Try a different search or reset the filters.</p><slot /></div>
  </div>
</template>
<style scoped>
.wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:720px}
th{background:var(--navy);color:#fff;text-align:left;font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;padding:.7rem 1rem}
td{padding:.7rem 1rem;border-top:1px solid var(--border);font-size:.92rem}tbody tr{transition:background .15s}tbody tr:hover{background:var(--blue-l)}
.id{font-family:var(--mono);color:var(--muted)}.t{font-weight:600;color:var(--blue)}.t:hover{color:var(--accent);text-decoration:underline}.n{text-align:right}
.tags{display:flex;flex-wrap:wrap;gap:.3rem}.tags span{font-size:.76rem;color:var(--muted);background:var(--bg);border:1px solid var(--border);padding:.05rem .45rem;border-radius:4px}
.st{display:inline-flex;align-items:center;gap:.35rem;font-size:.85rem;color:var(--muted)}.st.Solved{color:var(--ok);font-weight:600}.st.Attempted{color:var(--warn)}
.empty{text-align:center;padding:var(--s4) var(--s2);color:var(--muted);display:grid;gap:.4rem;justify-items:center}.empty h3{color:var(--navy)}
</style>
