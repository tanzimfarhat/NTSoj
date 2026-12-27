<script setup>
import { reactive, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Check, KeyRound, Copy, Download, Printer, RefreshCw } from 'lucide-vue-next'
const route = useRoute()
const isLab = route.query.type === 'lab'
const step = ref(1), done = ref(false), accounts = ref([]), copied = ref(false), err = ref('')
const f = reactive({ title: '', desc: '', date: '', time: '', duration: 2, format: 'ICPC Style', visibility: 'Private',
  course: '', section: '', labNo: '', instructor: '', mode: 'Online', teamSize: 1, venue: '',
  accountMode: 'temporary', prefix: isLab ? 'lab' : 'team', count: 30, pwMode: 'random', fixedPw: '', invitees: '', openReg: false })
const steps = ['Contest Details', 'Participants', 'Review']
const label = isLab ? 'Student' : f.teamSize > 1 ? 'Team' : 'Participant'
const pad = (n) => String(n).padStart(String(f.count).length < 2 ? 2 : String(f.count).length, '0')
const rnd = () => Array.from({ length: 8 }, () => 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 56)]).join('')
function generate() {
  const n = Math.min(Math.max(+f.count || 0, 1), 500)
  if (f.pwMode === 'same' && f.fixedPw.length < 6) { err.value = 'Shared password needs at least 6 characters'; return }
  err.value = ''
  accounts.value = Array.from({ length: n }, (_, i) => ({ username: `${f.prefix || 'user'}${pad(i + 1)}`, password: f.pwMode === 'same' ? f.fixedPw : rnd(), name: `${label} ${pad(i + 1)}` }))
}
const csv = computed(() => 'Username,Password,Name\n' + accounts.value.map(a => `${a.username},${a.password},${a.name}`).join('\n'))
async function copy() { try { await navigator.clipboard.writeText(csv.value); copied.value = true; setTimeout(() => (copied.value = false), 1500) } catch { /* ignore */ } }
function print() { window.print() }
function download() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv.value], { type: 'text/csv' })); a.download = 'contest-accounts.csv'; a.click() }
function next() {
  err.value = ''
  if (step.value === 1 && (!f.title.trim() || !f.date || !f.time)) { err.value = 'Title, date and start time are required'; return }
  if (step.value === 2 && f.accountMode === 'temporary' && !accounts.value.length) { err.value = 'Generate the temporary accounts first'; return }
  step.value++
}
</script>
<template>
  <div class="container wrap">
    <header class="page-head reveal"><div><h1>{{ isLab ? 'Create University Lab Contest' : 'Create Onsite / Online Contest' }}</h1><p>Set up the contest, then choose how participants will log in.</p></div>
      <RouterLink to="/contests" class="btn btn-outline">Cancel</RouterLink></header>
    <div v-if="!done" class="card box reveal">
      <ol class="steps"><li v-for="(s, i) in steps" :key="s" :class="{ on: step === i + 1, ok: step > i + 1 }"><i><Check v-if="step > i + 1" :size="14" /><template v-else>{{ i + 1 }}</template></i>{{ s }}</li></ol>
      <Transition name="fade" mode="out-in">
        <div v-if="step === 1" key="1" class="body">
          <label class="field">Contest title<input v-model="f.title" :placeholder="isLab ? 'e.g. CSE 2201 Lab Test 2' : 'e.g. VU Spring Programming Contest'" /></label>
          <label class="field">Description<textarea v-model="f.desc"></textarea></label>
          <div class="grid2"><label class="field">Start date<input v-model="f.date" type="date" /></label><label class="field">Start time (BST)<input v-model="f.time" type="time" /></label></div>
          <div class="grid2"><label class="field">Duration (hours)<input v-model.number="f.duration" type="number" min="0.5" step="0.5" /></label>
            <label class="field">Format<select v-model="f.format"><option>ICPC Style</option><option>IOI Style</option><option>Rated</option></select></label></div>
          <template v-if="isLab"><div class="grid2"><label class="field">Course (code / title)<input v-model="f.course" placeholder="CSE 2201" /></label><label class="field">Section<input v-model="f.section" placeholder="A" /></label></div>
            <div class="grid2"><label class="field">Lab number<input v-model="f.labNo" /></label><label class="field">Instructor<input v-model="f.instructor" /></label></div></template>
          <template v-else><div class="grid2"><label class="field">Mode<select v-model="f.mode"><option>Online</option><option>Onsite</option><option>Hybrid</option></select></label>
            <label class="field">Team size<input v-model.number="f.teamSize" type="number" min="1" max="5" /></label></div>
            <div class="grid2"><label class="field">Venue (onsite)<input v-model="f.venue" :disabled="f.mode === 'Online'" /></label>
              <label class="field">Visibility<select v-model="f.visibility"><option>Private</option><option>Public</option></select></label></div></template>
        </div>
        <div v-else-if="step === 2" key="2" class="body">
          <div class="modes">
            <label class="mode" :class="{ on: f.accountMode === 'temporary' }"><input v-model="f.accountMode" type="radio" value="temporary" /><KeyRound :size="20" /><b>Temporary accounts</b><span>Generate contest-only logins, like Coder OJ or ICPC teams. They expire after the contest.</span></label>
            <label class="mode" :class="{ on: f.accountMode === 'personal' }"><input v-model="f.accountMode" type="radio" value="personal" /><Check :size="20" /><b>Personal accounts</b><span>Participants join with their own NTSOJ accounts.</span></label>
          </div>
          <template v-if="f.accountMode === 'temporary'">
            <div class="grid2"><label class="field">Username prefix<input v-model="f.prefix" /></label><label class="field">Number of {{ isLab ? 'students' : f.teamSize > 1 ? 'teams' : 'participants' }}<input v-model.number="f.count" type="number" min="1" max="500" /></label></div>
            <div class="grid2"><label class="field">Passwords<select v-model="f.pwMode"><option value="random">Random for each account</option><option value="same">Same for everyone</option></select></label>
              <label v-if="f.pwMode === 'same'" class="field">Shared password<input v-model="f.fixedPw" /></label></div>
            <button class="btn btn-primary" @click="generate"><RefreshCw :size="15" />{{ accounts.length ? 'Regenerate' : 'Generate' }} Accounts</button>
            <div v-if="accounts.length" class="printable"><div class="bar"><b>{{ accounts.length }} accounts</b><span><button class="btn btn-outline sm" @click="copy"><Copy :size="14" />{{ copied ? 'Copied!' : 'Copy' }}</button>
              <button class="btn btn-outline sm" @click="download"><Download :size="14" />CSV</button><button class="btn btn-outline sm" @click="print"><Printer :size="14" />Print</button></span></div>
              <div class="tw"><table><thead><tr><th>#</th><th>Username</th><th>Password</th><th>Name</th></tr></thead><tbody><tr v-for="(a, i) in accounts" :key="a.username"><td>{{ i + 1 }}</td><td class="m">{{ a.username }}</td><td class="m">{{ a.password }}</td><td>{{ a.name }}</td></tr></tbody></table></div></div>
          </template>
          <template v-else><label class="field">Invite by handle or email (one per line)<textarea v-model="f.invitees"></textarea></label>
            <label class="chk"><input v-model="f.openReg" type="checkbox" /> Allow anyone to register for this contest</label></template>
        </div>
        <div v-else key="3" class="body review"><h2>Review</h2>
          <dl><dt>Type</dt><dd>{{ isLab ? 'University Lab Contest' : 'Onsite / Online Contest' }}</dd><dt>Title</dt><dd>{{ f.title }}</dd><dt>Starts</dt><dd>{{ f.date }} at {{ f.time }} BST</dd>
            <dt>Duration</dt><dd>{{ f.duration }} hours · {{ f.format }}</dd><dt v-if="isLab">Course</dt><dd v-if="isLab">{{ f.course || '—' }} · Section {{ f.section || '—' }}</dd>
            <dt v-else>Mode</dt><dd v-if="!isLab">{{ f.mode }} · team size {{ f.teamSize }}</dd><dt>Participants</dt><dd>{{ f.accountMode === 'temporary' ? accounts.length + ' temporary accounts' : 'Personal accounts' }}</dd></dl></div>
      </Transition>
      <p v-if="err" class="e" role="alert">{{ err }}</p>
      <footer><button class="btn btn-outline" :disabled="step === 1" @click="step--">Back</button>
        <button v-if="step < 3" class="btn btn-primary" @click="next">Next</button><button v-else class="btn btn-accent" @click="done = true">Create Contest</button></footer>
    </div>
    <div v-else class="card box ok reveal"><Check :size="40" /><h2>Contest created</h2><p><b>{{ f.title }}</b> has been scheduled. (Demo only: no data is saved.)</p><RouterLink to="/contests" class="btn btn-primary">Back to Contests</RouterLink></div>
  </div>
</template>
<style scoped>
.wrap{display:grid;gap:var(--s2);padding-bottom:var(--s2)}.box{padding:var(--s3);display:grid;gap:var(--s2)}.body{display:grid;gap:var(--s2)}
.steps{list-style:none;padding:0;display:flex;gap:1.5rem;flex-wrap:wrap}.steps li{display:flex;align-items:center;gap:.5rem;color:var(--muted);font-weight:600;font-size:.9rem}
.steps i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--bg);border:1px solid var(--border);font-style:normal;font-size:.78rem}
.steps .on{color:var(--navy)}.steps .on i{background:var(--navy);color:#fff;border-color:var(--navy)}.steps .ok i{background:var(--ok);color:#fff;border-color:var(--ok)}
.modes{display:grid;grid-template-columns:1fr 1fr;gap:var(--s2)}@media(max-width:640px){.modes{grid-template-columns:1fr}}
.mode{display:grid;gap:.3rem;padding:var(--s2);border:1px solid var(--border);border-radius:var(--r);cursor:pointer;color:var(--blue);transition:border-color .2s,background .2s}
.mode input{position:absolute;opacity:0}.mode.on{border-color:var(--accent);background:var(--blue-l)}.mode b{color:var(--navy)}.mode span{font-size:.85rem;color:var(--muted)}
.bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem;flex-wrap:wrap;gap:.5rem}.bar span{display:flex;gap:.4rem}.sm{padding:.3rem .7rem;font-size:.8rem}
.tw{max-height:300px;overflow:auto;border:1px solid var(--border);border-radius:6px}table{width:100%;border-collapse:collapse;font-size:.88rem}
th{background:var(--navy);color:#fff;text-align:left;padding:.5rem .8rem;position:sticky;top:0;font-size:.75rem;text-transform:uppercase}td{padding:.45rem .8rem;border-top:1px solid var(--border)}.m{font-family:var(--mono)}
.chk{display:flex;gap:.5rem;align-items:center;font-size:.9rem}footer{display:flex;justify-content:space-between;border-top:1px solid var(--border);padding-top:var(--s2)}footer .btn:disabled{opacity:.45;cursor:not-allowed}
.e{color:var(--bad);font-size:.88rem}h2{color:var(--navy)}dl{display:grid;grid-template-columns:130px 1fr;gap:.5rem 1rem;font-size:.92rem}dt{color:var(--muted);font-weight:600}
.ok{text-align:center;justify-items:center;color:var(--ok)}.ok p{color:var(--muted)}
</style>
