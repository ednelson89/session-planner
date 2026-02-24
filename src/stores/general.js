import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useGeneralStore = defineStore('general', () => {
  const room1List = ref([])
  const room2List = ref([])
  const room3List = ref([])
  const focusedItem = ref()
  return { room1List, room2List, room3List, focusedItem }
})
