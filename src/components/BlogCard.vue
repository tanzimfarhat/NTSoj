<script setup>defineProps({ blog: Object })</script>
<template>
  <article class="card b">
    <div class="meta"><span class="badge">{{ blog.tag }}</span><span>{{ blog.date }}</span></div>
    <h3><RouterLink :to="`/blog/${blog.id}`">{{ blog.title }}</RouterLink></h3>
    <p>{{ blog.desc }}</p>
    <footer><span>By <strong>{{ blog.author }}</strong></span><RouterLink :to="`/blog/${blog.id}`" class="more">Read More →</RouterLink></footer>
  </article>
</template>
<style scoped>
.b{padding:var(--s2) var(--s3);display:grid;gap:.5rem}.b:hover{border-color:var(--blue);transform:translateY(-2px)}
.meta{display:flex;gap:.8rem;align-items:center;font-size:.82rem;color:var(--muted)}h3{font-size:1.05rem;color:var(--navy)}h3 a:hover{color:var(--blue)}
p{color:var(--muted);font-size:.92rem}footer{display:flex;justify-content:space-between;font-size:.85rem;color:var(--muted)}.more{color:var(--blue);font-weight:600}.more:hover{color:var(--accent)}
</style>
