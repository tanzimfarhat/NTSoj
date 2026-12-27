<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Eye, EyeOff } from 'lucide-vue-next'
import LogoMark from '../components/LogoMark.vue'
const props = defineProps({ mode: String })
const router = useRouter(), isLogin = computed(() => props.mode === 'login')
const f = reactive({ name: '', handle: '', email: '', password: '', confirm: '' })
const show = ref(false), errors = ref({}), sent = ref(false)
function submit() {
  const e = {}
  if (!isLogin.value) {
    if (!f.name.trim()) e.name = 'Full name is required'
    if (!/^[A-Za-z0-9_]{3,20}$/.test(f.handle)) e.handle = '3–20 letters, digits or underscore'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email'
    if (f.password.length < 8) e.password = 'At least 8 characters'
    if (f.confirm !== f.password) e.confirm = 'Passwords do not match'
  } else {
    if (!f.handle.trim()) e.handle = 'Enter your handle or email'
    if (!f.password) e.password = 'Enter your password'
  }
  errors.value = e
  if (!Object.keys(e).length) { sent.value = true; setTimeout(() => router.push('/account'), 700) }
}
</script>
<template>
  <section class="container auth reveal">
    <aside class="side"><LogoMark /><h2>{{ isLogin ? 'Welcome back to NTSOJ' : 'Join NTSOJ today' }}</h2>
      <p>Your Journey in Competitive Programming Starts Here.</p>
      <ul><li>Practice 300+ problems</li><li>Join rated and university contests</li><li>Track your rating and progress</li></ul></aside>
    <form class="card form" novalidate @submit.prevent="submit">
      <h1>{{ isLogin ? 'Login' : 'Create your account' }}</h1>
      <label v-if="!isLogin" class="field" :class="{ bad: errors.name }">Full name<input v-model="f.name" autocomplete="name" /><span class="err">{{ errors.name }}</span></label>
      <label class="field" :class="{ bad: errors.handle }">{{ isLogin ? 'Handle or email' : 'Handle' }}<input v-model="f.handle" autocomplete="username" /><span class="err">{{ errors.handle }}</span></label>
      <label v-if="!isLogin" class="field" :class="{ bad: errors.email }">Email<input v-model="f.email" type="email" autocomplete="email" /><span class="err">{{ errors.email }}</span></label>
      <label class="field pw" :class="{ bad: errors.password }">Password
        <span class="pwbox"><input v-model="f.password" :type="show ? 'text' : 'password'" autocomplete="current-password" /><button type="button" :aria-label="show ? 'Hide password' : 'Show password'" @click="show = !show"><component :is="show ? EyeOff : Eye" :size="17" /></button></span><span class="err">{{ errors.password }}</span></label>
      <label v-if="!isLogin" class="field" :class="{ bad: errors.confirm }">Confirm password<input v-model="f.confirm" type="password" autocomplete="new-password" /><span class="err">{{ errors.confirm }}</span></label>
      <div v-if="isLogin" class="row"><label class="chk"><input type="checkbox" /> Remember me</label><a href="#" @click.prevent>Forgot password?</a></div>
      <button class="btn btn-primary full" :disabled="sent">{{ sent ? 'Redirecting...' : isLogin ? 'Login' : 'Register' }}</button>
      <p class="alt">{{ isLogin ? 'New to NTSOJ?' : 'Already have an account?' }} <RouterLink :to="isLogin ? '/register' : '/login'">{{ isLogin ? 'Register' : 'Login' }}</RouterLink></p>
      <p class="alt">Contest participant? Use the temporary account given by your organizer in the Login form.</p>
    </form>
  </section>
</template>
<style scoped>
.auth{display:grid;grid-template-columns:1fr 1.2fr;margin-top:var(--s4);border-radius:var(--r);overflow:hidden;box-shadow:var(--sh);border:1px solid var(--border)}
.side{background:linear-gradient(160deg,var(--navy-d),var(--blue));color:#fff;padding:var(--s4);display:grid;align-content:center;gap:1rem}.side p{color:#cfdcf3}
.side ul{padding-left:1.1rem;color:#cfdcf3;display:grid;gap:.3rem;font-size:.92rem}
.form{border:0;border-radius:0;box-shadow:none;padding:var(--s4);display:grid;gap:1rem}h1{color:var(--navy);font-size:1.5rem}
.pwbox{position:relative;display:block}.pwbox input{padding-right:2.4rem}.pwbox button{position:absolute;right:.5rem;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--muted);cursor:pointer}
.row{display:flex;justify-content:space-between;font-size:.85rem}.row a,.alt a{color:var(--blue);font-weight:600}.chk{display:flex;gap:.4rem;align-items:center}
.full{justify-content:center;padding:.7rem}.alt{font-size:.85rem;color:var(--muted);text-align:center}
@media(max-width:760px){.auth{grid-template-columns:1fr}.side{padding:var(--s3)}.form{padding:var(--s3)}}
</style>
