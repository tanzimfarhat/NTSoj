<script setup>
import { CalendarDays, Clock, Timer } from 'lucide-vue-next'
defineProps({ contest: Object })
const cls = (s) => (s === 'Registration Open' ? 'ok' : s === 'Upcoming' ? '' : 'warn')
</script>
<template>
  <article class="card c">
    <div class="top"><span class="badge">{{ contest.type }}</span><span class="badge" :class="cls(contest.status)">{{ contest.status }}</span></div>
    <h3>{{ contest.title }}</h3>
    <ul>
      <li><CalendarDays :size="15" />{{ contest.date }}</li>
      <li><Clock :size="15" />{{ contest.time }}</li>
      <li><Timer :size="15" />{{ contest.duration }}</li>
    </ul>
    <RouterLink :to="`/contest/${contest.id}`" class="btn btn-outline">View Details</RouterLink>
  </article>
</template>
<style scoped>
.c{padding:var(--s2) var(--s3);display:grid;gap:.7rem;border-left:4px solid var(--blue)}.c:hover{transform:translateY(-3px);border-left-color:var(--accent)}
.top{display:flex;justify-content:space-between;gap:.5rem}h3{font-size:1.05rem;color:var(--navy);line-height:1.35}
ul{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;color:var(--muted);font-size:.88rem}li{display:flex;align-items:center;gap:.35rem}.btn{justify-self:start}
</style>
