<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Имитация загрузки данных с сервера
const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 1000) // Данные "загрузятся" через 1 секунду
})

const stats = [
  { title: 'Всего заявок', value: 12, color: 'bg-blue-500' },
  { title: 'В работе', value: 4, color: 'bg-yellow-500' },
  { title: 'Выполнено', value: 3, color: 'bg-green-500' },
  { title: 'Просрочено', value: 1, color: 'bg-red-500' },
]
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Дашборд</h1>
      <p class="text-gray-500">Общая статистика по вашим задачам.</p>
    </div>

    <!-- Loading State (Скелетоны) -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <div v-for="i in 4" :key="i" class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div class="h-8 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>

    <!-- Реальные данные -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <div v-for="(stat, index) in stats" :key="index" class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
        <div :class="`w-12 h-12 rounded-full ${stat.color} bg-opacity-20 flex items-center justify-center`">
          <div :class="`w-6 h-6 rounded-full ${stat.color}`"></div>
        </div>
        <div>
          <p class="text-sm text-gray-500 font-medium">{{ stat.title }}</p>
          <p class="text-2xl font-bold text-gray-800">{{ stat.value }}</p>
        </div>
      </div>
    </div>

    <!-- Заглушка для графика -->
    <div class="mt-6 bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-64 flex items-center justify-center text-gray-400">
      [ Здесь будет график активности ]
    </div>
  </div>
</template>

