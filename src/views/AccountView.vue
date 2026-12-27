<script setup>
import { computed } from 'vue'
import { user, ratingHistory, byDifficulty, byTopic, recent } from '../data/account'
const W = 600, H = 180, min = Math.min(...ratingHistory) - 50, max = Math.max(...ratingHistory) + 50
const pts = computed(() => ratingHistory.map((r, i) => [20 + i * ((W - 40) / (ratingHistory.length - 1)), H - 20 - ((r - min) / (max - min)) * (H - 40)]))
const line = computed(() => pts.value.map(p => p.join(',')).join(' '))
const cards = [['Rating', user.rating], ['Max Rating', user.maxRating], ['Problems Solved', user.solved], ['Contests', user.contests], ['Submissions', user.submissions]]
const topMax = Math.max(...byTopic.map(t => t[1]))
const vcls = (v) => (v === 'Accepted' ? 'ok' : v === 'Wrong Answer' ? 'bad' : 'warn')
</script>
<template>
  <div class="container wrap">
    <header class="card prof reveal"><div class="av">{{ user.name.split(' ').map(w => w[0]).join('') }}</div>
      <div><h1>{{ user.handle }}</h1><p>{{ user.name }} · {{ user.university }}</p><p class="m">Joined {{ user.joined }}</p></div><span class="badge rk">{{ user.rank }}</span></header>
    <div class="stats reveal" style="--d:.05s"><div v-for="[l, v] in cards" :key="l" class="card"><b>{{ v }}</b><span>{{ l }}</span></div></div>
    <div class="two reveal" style="--d:.1s">
      <section class="card box"><h2 class="section-title">Rating History</h2>
        <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Rating history chart"><line x1="20" :x2="W - 20" :y1="H - 20" :y2="H - 20" stroke="var(--border)" />
          <polyline :points="line" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round" /><circle v-for="(p, i) in pts" :key="i" :cx="p[0]" :cy="p[1]" r="4" fill="#fff" stroke="var(--accent)" stroke-width="2"><title>{{ ratingHistory[i] }}</title></circle></svg></section>
      <section class="card box"><h2 class="section-title">Solved by Difficulty</h2>
        <div v-for="[n, v, c] in byDifficulty" :key="n" class="bar"><span>{{ n }}</span><i><u :style="{ width: v / user.solved * 100 + '%', background: c }"></u></i><b>{{ v }}</b></div>
        <h2 class="section-title" style="margin-top:1rem">Top Topics</h2>
        <div v-for="[n, v] in byTopic" :key="n" class="bar"><span>{{ n }}</span><i><u :style="{ width: v / topMax * 100 + '%', background: 'var(--blue)' }"></u></i><b>{{ v }}</b></div></section>
    </div>
    <section class="card box reveal" style="--d:.15s"><h2 class="section-title">Recent Submissions</h2>
      <div class="tw"><table><thead><tr><th>Problem</th><th>Verdict</th><th>Language</th><th>Time</th></tr></thead>
        <tbody><tr v-for="r in recent" :key="r.time"><td><RouterLink :to="`/problem/${r.id}`" class="t">{{ r.id }} · {{ r.title }}</RouterLink></td><td><span class="badge" :class="vcls(r.verdict)">{{ r.verdict }}</span></td><td>{{ r.lang }}</td><td class="m">{{ r.time }}</td></tr></tbody></table></div></section>
  </div>
</template>
<style scoped>
.wrap{display:grid;gap:var(--s2);padding-top:var(--s3)}.prof{display:flex;align-items:center;gap:var(--s2);padding:var(--s3);flex-wrap:wrap}.prof h1{color:var(--navy)}.prof p{color:var(--muted)}.m{font-size:.85rem}
.av{width:68px;height:68px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:700;font-size:1.3rem;border:3px solid var(--accent)}.rk{margin-left:auto}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:var(--s2)}.stats .card{padding:.8rem 1.2rem;display:grid}.stats b{font-size:1.5rem;color:var(--blue)}.stats span{font-size:.8rem;color:var(--muted)}
.two{display:grid;grid-template-columns:1.3fr 1fr;gap:var(--s2)}@media(max-width:860px){.two{grid-template-columns:1fr}}.box{padding:var(--s2) var(--s3)}
.bar{display:grid;grid-template-columns:130px 1fr 32px;align-items:center;gap:.6rem;font-size:.85rem;margin:.4rem 0}.bar i{height:8px;background:var(--bg);border-radius:4px;overflow:hidden}.bar u{display:block;height:100%;border-radius:4px;transition:width .6s}.bar b{text-align:right}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:520px;font-size:.9rem}th{text-align:left;color:var(--muted);font-size:.75rem;text-transform:uppercase;padding:.4rem .6rem}td{padding:.55rem .6rem;border-top:1px solid var(--border)}
.t{color:var(--blue);font-weight:600}.t:hover{color:var(--accent)}.m{font-family:var(--mono)}
</style>
