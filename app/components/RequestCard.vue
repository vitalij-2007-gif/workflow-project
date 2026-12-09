<script setup lang="ts">
import type { Request } from '~/utils/mockData'

defineProps<{
  request: Request
}>()

// Функция для цвета статуса
const getStatusColor = (status: string) => {
  switch (status) {
    case 'Новая': return 'bg-blue-100 text-blue-700'
    case 'В работе': return 'bg-yellow-100 text-yellow-700'
    case 'Выполнена': return 'bg-green-100 text-green-700'
    case 'Отклонена': return 'bg-red-100 text-red-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

// Функция для цвета приоритета
const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'Высокий': return 'text-red-600'
    case 'Средний': return 'text-yellow-600'
    case 'Низкий': return 'text-green-600'
    default: return 'text-gray-600'
  }
}
</script>

<template>
  <NuxtLink :to="`/requests/${request.id}`" class="block group">
    <div class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-200">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
          {{ request.title }}
        </h3>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full" :class="getStatusColor(request.status)">
          {{ request.status }}
        </span>
      </div>
      
      <p class="text-sm text-gray-500 line-clamp-2 mb-4">
        {{ request.description }}
      </p>
      
      <div class="flex justify-between items-center text-sm border-t border-gray-100 pt-3">
        <span class="text-gray-500">👤 {{ request.author }}</span>
        <div class="flex items-center space-x-3">
          <span class="font-medium" :class="getPriorityColor(request.priority)">
            ⚡ {{ request.priority }}
          </span>
          <span class="text-gray-400">📅 {{ request.date }}</span>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
