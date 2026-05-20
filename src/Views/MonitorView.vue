<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 p-4 font-mono antialiased selection:bg-blue-500/30">
    <main class="max-w-4xl mx-auto space-y-6">
      
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 class="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            Satélites sobre CABA
          </h1>
          <p class="text-xs text-slate-400">Monitoreo en tiempo real</p>
        </div>

        <select
          v-model="categoriaSeleccionada"
          @change="cargarSatelites"
          class="bg-slate-900 border border-slate-700 text-xs rounded px-3 py-1.5 text-slate-200 outline-none focus:border-blue-500 transition-colors"
        >
          <option value="0">Todos</option>
          <option value="3">Clima</option>
          <option value="20">Navegación / GPS</option>
          <option value="52">Starlink</option>
        </select>
      </header>

      <div v-if="satelites.length === 0" class="text-center py-12 text-xs text-slate-500 tracking-widest animate-pulse">
        CONECTANDO CON N2YO API...
      </div>

      <div v-else class="border border-slate-800 rounded-lg overflow-hidden bg-slate-900/40 backdrop-blur-sm">
        <div class="hidden sm:grid grid-cols-5 gap-2 px-4 py-2 bg-slate-900 text-[10px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-800">
          <div>Nombre</div>
          <div>NORAD ID</div>
          <div class="text-right">Latitud</div>
          <div class="text-right">Longitud</div>
          <div class="text-right">Altitud</div>
        </div>

        <div class="divide-y divide-slate-800/60">
          <div 
            v-for="sat in satelites" 
            :key="sat.satid"
            class="grid grid-cols-2 sm:grid-cols-5 gap-1 sm:gap-2 px-4 py-3 text-xs items-center hover:bg-slate-800/30 transition-colors"
          >
            <div class="font-bold text-white truncate sm:col-span-1">{{ sat.satname }}</div>
            <div class="text-slate-500 font-mono text-[11px] sm:block hidden">#{{ sat.satid }}</div>
            
            <div class="text-right text-sky-400 font-mono sm:col-span-1">
              <span class="sm:hidden text-[10px] text-slate-600 mr-1">LAT:</span>
              {{ sat.latActual || '---' }}
            </div>
            <div class="text-right text-sky-400 font-mono">
              <span class="sm:hidden text-[10px] text-slate-600 mr-1">LNG:</span>
              {{ sat.lngActual || '---' }}
            </div>
            
            <div class="text-right text-emerald-400 font-mono col-span-2 sm:col-span-1 border-t border-slate-800/40 sm:border-0 pt-1 sm:pt-0 mt-1 sm:mt-0">
              <span class="sm:hidden text-[10px] text-slate-600 mr-1">ALT:</span>
              {{ sat.satalt }} km
            </div>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { getSatellitesByCat, getSatPosition } from '@/api/satelliteService';

const satelites = ref([]);
const categoriaSeleccionada = ref("0");
let timer = null;

const actualizarPosiciones = async () => {
  for (let sat of satelites.value) {
    const pos = await getSatPosition(sat.satid);
    if (pos) {
      sat.latActual = pos.satlatitude.toFixed(4);
      sat.lngActual = pos.satlongitude.toFixed(4);
    }
  }
};

const cargarSatelites = async () => {
  const data = await getSatellitesByCat(categoriaSeleccionada.value);
  satelites.value = data.map(s => ({ ...s, latActual: null, lngActual: null }));
  actualizarPosiciones();
};

onMounted(() => {
  cargarSatelites();
  timer = setInterval(actualizarPosiciones, 5000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>