<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, GraduationCap, Globe, X } from 'lucide-vue-next'
import ContestCard from '../components/ContestCard.vue'
import { contests, pastContests } from '../data/contests'
const tab = ref('upcoming'), modal = ref(false), router = useRouter()
const go = (type) => router.push({ path: '/contests/create', query: { type } })
</script>
<template>
  <div class="container wrap">
    <header class="page-head reveal"><div><h1>Contests</h1><p>Compete in upcoming contests or review past ones.</p></div>
      <button class="btn btn-accent" @click="modal = true"><Plus :size="16" />Create Contest</button></header>
    <div class="tabs reveal" style="--d:.05s" role="tablist">
      <button :class="{ on: tab === 'upcoming' }" role="tab" @click="tab = 'upcoming'">Upcoming ({{ contests.length }})</button>
      <button :class="{ on: tab === 'past' }" role="tab" @click="tab = 'past'">Past Contests ({{ pastContests.length }})</button>
    </div>
    <Transition name="fade" mode="out-in">
      <div v-if="tab === 'upcoming'" key="u" class="list"><ContestCard v-for="c in contests" :key="c.id" :contest="c" /></div>
      <div v-else key="p" class="card tw"><table>
        <thead><tr><th>Contest</th><th>Type</th><th>Date</th><th>Duration</th><th class="n">Participants</th><th></th></tr></thead>
        <tbody><tr v-for="c in pastContests" :key="c.id"><td><RouterLink :to="`/contest/${c.id}`" class="t">{{ c.title }}</RouterLink></td>
          <td><span class="badge">{{ c.type }}</span></td><td>{{ c.date }}</td><td>{{ c.duration }}</td><td class="n">{{ c.participants }}</td>
          <td><RouterLink :to="`/contest/${c.id}`" class="btn btn-outline sm">Standings</RouterLink></td></tr></tbody></table></div>
    </Transition>
    <Transition name="fade"><div v-if="modal" class="ov" @click.self="modal = false"><div class="card md" role="dialog" aria-modal="true" aria-label="Choose contest type">
      <button class="x" aria-label="Close" @click="modal = false"><X :size="18" /></button>
      <h2>Create a Contest</h2><p>Choose the type of contest you want to organize.</p>
      <div class="opts">
        <button class="opt" @click="go('lab')"><GraduationCap :size="30" /><b>University Lab Contest</b><span>For lab tests and classes. Create temporary student accounts per course section.</span></button>
        <button class="opt" @click="go('general')"><Globe :size="30" /><b>Onsite / Online Contest</b><span>General contests: ICPC-style teams, rated or open. Temporary or personal accounts.</span></button>
      </div></div></div></Transition>
  </div>
</template>
<style scoped>
.wrap{display:grid;gap:var(--s2);padding-bottom:var(--s2)}.list{display:grid;gap:var(--s2)}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:720px}th{background:var(--navy);color:#fff;text-align:left;font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;padding:.7rem 1rem}
td{padding:.7rem 1rem;border-top:1px solid var(--border);font-size:.92rem}tbody tr:hover{background:var(--blue-l)}.n{text-align:right}.t{font-weight:600;color:var(--blue)}.t:hover{color:var(--accent)}.sm{padding:.3rem .7rem;font-size:.8rem}
.ov{position:fixed;inset:0;background:rgba(7,28,63,.55);z-index:100;display:grid;place-items:center;padding:1rem}
.md{padding:var(--s3);width:min(640px,100%);position:relative;display:grid;gap:.6rem}.md h2{color:var(--navy)}.md p{color:var(--muted)}
.x{position:absolute;right:.8rem;top:.8rem;background:none;border:0;cursor:pointer;color:var(--muted)}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:var(--s2);margin-top:.6rem}@media(max-width:560px){.opts{grid-template-columns:1fr}}
.opt{display:grid;gap:.4rem;text-align:left;padding:var(--s2);background:#fff;border:1px solid var(--border);border-radius:var(--r);cursor:pointer;color:var(--blue);transition:border-color .2s,transform .2s,background .2s}
.opt:hover{border-color:var(--accent);background:var(--blue-l);transform:translateY(-2px)}.opt b{color:var(--navy)}.opt span{color:var(--muted);font-size:.85rem}
</style>
