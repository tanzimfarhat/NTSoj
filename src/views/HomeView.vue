<script setup>
import ContestCard from '../components/ContestCard.vue'
import BlogCard from '../components/BlogCard.vue'
import { contests, stats, announcements } from '../data/contests'
import { blogs } from '../data/blogs'
</script>
<template>
  <div>
    <section class="hero"><div class="container reveal">
      <h1>Your Journey in Competitive Programming Starts Here.</h1>
      <p>Practice problems, compete with programmers, and improve your problem-solving skills with NTSOJ.</p>
      <div class="cta"><RouterLink to="/problemset" class="btn btn-accent">Explore Problems</RouterLink><RouterLink to="/contests" class="btn hb">View Contests</RouterLink></div>
    </div></section>
    <div class="container grid">
      <div>
        <section class="reveal" style="--d:.1s"><h2 class="section-title">Upcoming Public Contests</h2>
          <div class="list"><ContestCard v-for="c in contests" :key="c.id" :contest="c" /></div></section>
        <section class="reveal" style="--d:.2s;margin-top:var(--s4)"><h2 class="section-title">Latest Blogs &amp; Editorials</h2>
          <div class="list"><BlogCard v-for="b in blogs" :key="b.id" :blog="b" /></div></section>
      </div>
      <aside class="side reveal" style="--d:.3s">
        <div class="card box"><h2 class="section-title">Platform Statistics</h2>
          <dl><div v-for="s in stats" :key="s.label"><dt>{{ s.value }}</dt><dd>{{ s.label }}</dd></div></dl></div>
        <div class="card box"><h2 class="section-title">Announcements</h2>
          <ul><li v-for="a in announcements" :key="a.text"><b>{{ a.date }}</b><span>{{ a.text }}</span></li></ul></div>
        <div class="card box feat"><h2>Featured Contest</h2><p>Weekly Algorithm Sprint #42 — 25 Nov, 20:00 BST</p><RouterLink to="/contest/1" class="btn btn-accent">Register Now</RouterLink></div>
      </aside>
    </div>
  </div>
</template>
<style scoped>
.hero{background:linear-gradient(135deg,var(--navy-d),var(--blue));color:#fff;padding:var(--s4) 0}
h1{font-size:clamp(1.6rem,3.4vw,2.2rem);max-width:700px;line-height:1.25}.hero p{margin:.8rem 0 1.4rem;color:#cfdcf3;max-width:600px}
.cta{display:flex;gap:.7rem;flex-wrap:wrap}.hb{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}.hb:hover{background:rgba(255,255,255,.12)}
.grid{display:grid;grid-template-columns:1fr 320px;gap:var(--s3);margin-top:var(--s3)}.list{display:grid;gap:var(--s2)}
.side{display:grid;gap:var(--s2);align-content:start}.box{padding:var(--s2) var(--s3)}.box .section-title{font-size:1rem}
dl{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}dt{font-size:1.4rem;font-weight:700;color:var(--navy)}dd{font-size:.8rem;color:var(--muted)}
ul{list-style:none;padding:0;display:grid;gap:.7rem;font-size:.88rem}li{display:grid;gap:.1rem}li b{color:var(--accent);font-size:.78rem}
.feat{background:var(--navy);color:#fff;display:grid;gap:.6rem;justify-items:start}.feat h2{font-size:1rem}.feat p{color:#cfdcf3;font-size:.9rem}
@media(max-width:900px){.grid{grid-template-columns:1fr}.side{order:-1}}
</style>
