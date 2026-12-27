<script setup>import LogoMark from './LogoMark.vue'</script>
<template>
  <div class="loader" role="status" aria-live="polite">
    <div class="ring"><LogoMark /></div>
    <p>Preparing NTSOJ...</p><div class="bar"><i></i></div>
  </div>
</template>
<style scoped>
.loader{position:fixed;inset:0;z-index:999;background:var(--navy-d);display:grid;place-content:center;justify-items:center;gap:1.2rem;color:#fff}
.ring{display:grid;place-items:center;width:96px;height:96px;border:3px solid rgba(255,255,255,.15);border-top-color:var(--accent);border-radius:50%;animation:spin 1s linear infinite}
.ring svg{animation:spin 1s linear infinite reverse}
p{font-size:.95rem;letter-spacing:.04em;color:#cfdcf3}
.bar{width:160px;height:3px;background:rgba(255,255,255,.15);border-radius:2px;overflow:hidden}.bar i{display:block;width:40%;height:100%;background:var(--accent);animation:slide 1s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}@keyframes slide{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
</style>
