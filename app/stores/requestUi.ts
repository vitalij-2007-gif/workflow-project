// app/stores/requestUi.ts
import { defineStore } from 'pinia'

export const useRequestUiStore = defineStore('requestUi', {
  state: () => ({
    // Настройка: показывать карточки или таблицу (сохранится в localStorage)
    viewMode: 'cards' as 'cards' | 'table', 
    
    // Данные для Undo (какое поле изменили, старое и новое значение)
    lastAction: null as null | {
      requestId: number,
      field: string,
      oldValue: string,
      newValue: string
    }
  }),
  actions: {
    setViewMode(mode: 'cards' | 'table') {
      this.viewMode = mode
    },
    setLastAction(action: any) {
      this.lastAction = action
    },
    clearLastAction() {
      this.lastAction = null
    }
  },
  // Включаем сохранение в localStorage (только viewMode)
  persist: {
    pick: ['viewMode']
  }
})
