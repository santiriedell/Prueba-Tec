<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-white font-sans">
    <header class="bg-slate-800 border-b border-slate-700 p-4 shadow-lg">
      <nav class="max-w-4xl mx-auto flex justify-between items-center">
        <h1 class="text-xl font-bold text-indigo-400 tracking-tighter">SATELITES</h1>
        <div class="space-x-6">
          <RouterLink to="/monitor" class="hover:text-indigo-300 transition-colors" active-class="text-indigo-400 font-bold">Monitor</RouterLink>
          <RouterLink to="/buscar" class="hover:text-indigo-300 transition-colors" active-class="text-indigo-400 font-bold">Buscador</RouterLink>
        </div>
      </nav>
    </header>

    <main class="max-w-5xl mx-auto">
      <RouterView />
    </main>
  </div>
</template>
