import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core';

export const useSatelliteStore = defineStore('satellites', {
  state: () => ({
    // Se guarda solo en el navegador del usuario
    favorites: useStorage('my-satellites-db', []),
    selectedSatId: 25544 // Iniciamos con la ISS
  }),
  actions: {
    toggleFavorite(sat) {
      const index = this.favorites.findIndex(s => s.satid === sat.satid);
      if (index > -1) {
        this.favorites.splice(index, 1);
      } else {
        this.favorites.push({
          satid: sat.satid,
          satname: sat.satname,
          category: sat.category || 'General'
        });
      }
    },
    isFavorite(id) {
      return this.favorites.some(s => s.satid === id);
    }
  }
});