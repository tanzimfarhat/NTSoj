<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import LoadingScreen from './components/LoadingScreen.vue'
const loading = ref(true), router = useRouter()
let t
const flash = (ms) => { loading.value = true; clearTimeout(t); t = setTimeout(() => (loading.value = false), ms) }
onMounted(() => { flash(900) })
router.beforeEach((to, from) => { if (to.name === 'home' || to.name === 'problemset') { if (from.name) flash(350) } })
</script>
<template>
  <Transition name="fade"><LoadingScreen v-if="loading" /></Transition>
  <Navbar />
  <main style="min-height:70vh">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in"><component :is="Component" :key="route.path" /></Transition>
    </RouterView>
  </main>
  <Footer />
</template>
