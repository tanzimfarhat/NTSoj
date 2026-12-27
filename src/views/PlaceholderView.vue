<script setup>import { useRoute } from 'vue-router'; const route = useRoute()</script>
<template><section class="container ph card reveal"><h1>{{ route.name }}</h1><p>This page is coming soon.<span v-if="route.params.id"> (ID: {{ route.params.id }})</span></p><RouterLink to="/" class="btn btn-primary">Back to Home</RouterLink></section></template>
<style scoped>.ph{margin-top:var(--s4);padding:var(--s4);text-align:center;display:grid;gap:1rem;justify-items:center}h1{color:var(--navy)}p{color:var(--muted)}</style>
