<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockRequests } from '~/utils/mockData'

// Состояние для фильтров
const filterStatus = ref('Все')
const filterPriority = ref('Все')

// Вычисляемый список заявок, который зависит от выбранных фильтров
const filteredRequests = computed(() => {
  return mockRequests.filter(req => {
    const matchStatus = filterStatus.value === 'Все' || req.status === filterStatus.value
    const matchPriority = filterPriority.value === 'Все' || req.priority === filterPriority.value
    return matchStatus && matchPriority
  })
})
</script>

<template>
  <div>
    <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h1 class="text-2xl font-bold text-gray-800">Все заявки</h1>
      
      <!-- Фильтры -->
      <div class="flex flex-wrap gap-3">
        <!-- Фильтр по статусу -->
        <select v-model="filterStatus" class="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="Все">Все статусы</option>
          <option value="Новая">Новая</option>
          <option value="В работе">В работе</option>
          <option value="Выполнена">Выполнена</option>
          <option value="Отклонена">Отклонена</option>
        </select>

        <!-- Фильтр по приоритету -->
        <select v-model="filterPriority" class="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="Все">Все приоритеты</option>
          <option value="Высокий">Высокий</option>
          <option value="Средний">Средний</option>
          <option value="Низкий">Низкий</option>
        </select>
      </div>
    </div>

    <!-- Сетка карточек -->
    <div v-if="filteredRequests.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <RequestCard 
        v-for="req in filteredRequests" 
        :key="req.id" 
        :request="req" 
      />
    </div>

    <!-- Состояние "Пусто" (Empty state) -->
    <div v-else class="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
      <div class="text-5xl mb-4">🔍</div>
      <h3 class="text-lg font-medium text-gray-900 mb-1">Заявки не найдены</h3>
      <p class="text-gray-500">Попробуйте изменить параметры фильтрации.</p>
      <button @click="filterStatus = 'Все'; filterPriority = 'Все'" class="mt-4 text-indigo-600 hover:text-indigo-800 font-medium">
        Сбросить фильтры
      </button>
    </div>
  </div>
</template>
