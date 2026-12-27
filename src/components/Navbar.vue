<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import LogoMark from './LogoMark.vue'
const open = ref(false), route = useRoute()
watch(() => route.path, () => (open.value = false))
const links = [['Home', '/'], ['Problemset', '/problemset'], ['Contests', '/contests'], ['Rating', '/rating'], ['Blog', '/blog']]
</script>
<template>
  <header class="nav">
    <div class="container bar">
      <RouterLink to="/" class="brand" aria-label="NTSOJ home"><LogoMark /><span>NTSOJ</span></RouterLink>
      <button class="burger" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open"><component :is="open ? X : Menu" :size="22" /></button>
      <nav class="menu" :class="{ open }" aria-label="Main">
        <RouterLink v-for="[n, p] in links" :key="p" :to="p" class="lnk" :class="{ active: p === '/' ? route.path === '/' : route.path.startsWith(p) }">{{ n }}</RouterLink>
        <span class="auth"><RouterLink to="/account" class="lnk" :class="{ active: route.path==='/account' }">Account</RouterLink><RouterLink to="/login" class="btn btn-outline">Login</RouterLink><RouterLink to="/register" class="btn btn-primary">Register</RouterLink></span>
      </nav>
    </div>
  </header>
</template>
<style scoped>
.nav{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid var(--border)}
.bar{display:flex;align-items:center;gap:2rem;height:64px}
.brand{display:flex;align-items:center;gap:.6rem;font-weight:700;font-size:1.25rem;color:var(--navy);letter-spacing:.02em}
.menu{display:flex;align-items:center;flex:1;gap:.25rem}
.lnk{position:relative;padding:.5rem .85rem;font-weight:500;color:var(--muted);transition:color .2s}
.lnk::after{content:'';position:absolute;left:.85rem;right:.85rem;bottom:-12px;height:3px;background:var(--accent);transform:scaleX(0);transition:transform .25s}
.lnk:hover{color:var(--navy)}.lnk.active{color:var(--navy);font-weight:600}.lnk.active::after{transform:scaleX(1)}
.auth{margin-left:auto;display:flex;gap:.5rem}
.burger{display:none;margin-left:auto;background:none;border:0;color:var(--navy);cursor:pointer}
@media(max-width:820px){.burger{display:block}.bar{flex-wrap:wrap;height:auto;min-height:64px;gap:0}
.menu{display:none;flex-direction:column;align-items:stretch;width:100%;padding-bottom:1rem}.menu.open{display:flex}
.lnk::after{display:none}.lnk.active{background:var(--blue-l);border-radius:6px}.auth{margin:.5rem 0 0}.auth .btn{flex:1;justify-content:center}}
</style>
