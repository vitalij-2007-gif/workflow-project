<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Request, ApiResponse } from '~/types'

const route = useRoute()
const router = useRouter()
const uiStore = useRequestUiStore()

// Функция переключения вида
const toggleView = () => {
  uiStore.setViewMode(uiStore.viewMode === 'cards' ? 'table' : 'cards')
}

// 1. Берем начальные значения из URL (если есть)
const search = ref((route.query.q as string) || '')
const filterStatus = ref((route.query.status as string) || 'Все')
const filterPriority = ref((route.query.priority as string) || 'Все')
const currentPage = ref(Number(route.query.page) || 1)
const sortOrder = ref((route.query.sort as string) || 'date_desc')

// 2. Дебаунс для поиска (ждем 500мс после последнего символа)
const debouncedSearch = useDebounce(search, 500)

// 3. Синхронизация фильтров с URL
watch([debouncedSearch, filterStatus, filterPriority, currentPage, sortOrder], () => {
  router.push({
    query: {
      q: debouncedSearch.value || undefined,
      status: filterStatus.value !== 'Все' ? filterStatus.value : undefined,
      priority: filterPriority.value !== 'Все' ? filterPriority.value : undefined,
      page: currentPage.value > 1 ? currentPage.value : undefined,
      sort: sortOrder.value !== 'date_desc' ? sortOrder.value : undefined,
    }
  })
})

// 4. Запрос к API через useFetch
const { data, pending, error, refresh } = await useFetch<ApiResponse<Request>>('/api/requests', {
  query: {
    q: debouncedSearch,
    status: filterStatus,
    priority: filterPriority,
    page: currentPage,
    sort: sortOrder
  }
})

// Сброс всех фильтров
const resetFilters = () => {
  search.value = ''
  filterStatus.value = 'Все'
  filterPriority.value = 'Все'
  currentPage.value = 1
  sortOrder.value = 'date_desc'
}
</script>

<template>
  <div>
    <!-- Шапка с поиском и сортировкой -->
    <div class="mb-6 flex flex-col gap-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 class="text-2xl font-bold text-gray-800">Все заявки</h1>
        
        <div class="flex items-center gap-3">
          <!-- Переключатель вида -->
          <button @click="toggleView" class="flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-1.5 rounded-lg transition-colors text-sm font-medium shadow-sm">
            <span v-if="uiStore.viewMode === 'cards'">Таблица 📋</span>
            <span v-else>Карточки 🗂️</span>
          </button>

          <span class="text-sm text-gray-500">Сортировка:</span>
          <select v-model="sortOrder" class="bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="date_desc">Сначала новые</option>
            <option value="date_asc">Сначала старые</option>
          </select>
        </div>
      </div>
        <h1 class="text-2xl font-bold text-gray-800">Все заявки</h1>
        
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-500">Сортировка:</span>
          <select v-model="sortOrder" class="bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="date_desc">Сначала новые</option>
            <option value="date_asc">Сначала старые</option>
          </select>
        </div>
      </div>
      
      <!-- Панель фильтров -->
      <div class="flex flex-col md:flex-row gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <!-- Поле поиска -->
        <div class="flex-1 relative">
          <input 
            v-model="search" 
            type="text" 
            placeholder="Поиск по названию или описанию... (введите 'error' для теста ошибки)" 
            class="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
          <span class="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>

        <select v-model="filterStatus" class="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="Все">Все статусы</option>
          <option value="Новая">Новая</option>
          <option value="В работе">В работе</option>
          <option value="Выполнена">Выполнена</option>
          <option value="Отклонена">Отклонена</option>
        </select>

        <select v-model="filterPriority" class="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="Все">Все приоритеты</option>
          <option value="Высокий">Высокий</option>
          <option value="Средний">Средний</option>
          <option value="Низкий">Низкий</option>
        </select>
      </div>
    </div>

    <!-- ERROR STATE (Ошибка сервера) -->
    <div v-if="error" class="text-center py-16 bg-red-50 rounded-xl border border-red-200 mb-6">
      <div class="text-5xl mb-4">⚠️</div>
      <h3 class="text-xl font-bold text-red-800 mb-2">Что-то пошло не так</h3>
      <p class="text-red-600 mb-4">
        {{ error.statusCode === 429 ? 'Слишком много запросов. Подождите немного.' : 'Не удалось загрузить данные. Сервер вернул ошибку.' }}
      </p>
      <button @click="refresh()" class="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition">
        Повторить запрос
      </button>
    </div>

    <!-- LOADING STATE (Скелетоны) -->
    <div v-else-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="i in 6" :key="i" class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm animate-pulse">
        <div class="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>
        <div class="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div class="h-4 bg-gray-200 rounded w-4/5 mb-4"></div>
        <div class="flex justify-between mt-4 pt-3 border-t border-gray-100">
          <div class="h-4 bg-gray-200 rounded w-1/4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    </div>

    <!-- СПИСОК ЗАЯВОК (Карточки или Таблица) -->
    <div v-else-if="data && data.data.length > 0">
      
      <!-- Вид: Карточки -->
      <div v-if="uiStore.viewMode === 'cards'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <RequestCard v-for="req in data.data" :key="req.id" :request="req" />
      </div>

      <!-- Вид: Таблица -->
      <div v-else class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden overflow-x-auto">
        <table class="w-full text-left text-sm text-gray-500">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
            <tr>
              <th scope="col" class="px-6 py-3">ID</th>
              <th scope="col" class="px-6 py-3">Название</th>
              <th scope="col" class="px-6 py-3">Статус</th>
              <th scope="col" class="px-6 py-3">Приоритет</th>
              <th scope="col" class="px-6 py-3">Автор</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="req in data.data" :key="req.id" class="bg-white border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors" @click="$router.push(`/requests/${req.id}`)">
              <td class="px-6 py-4 font-medium text-gray-900">#{{ req.id }}</td>
              <td class="px-6 py-4 font-medium text-gray-900">{{ req.title }}</td>
              <td class="px-6 py-4">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold" 
                  :class="{
                    'bg-blue-100 text-blue-700': req.status === 'Новая',
                    'bg-yellow-100 text-yellow-700': req.status === 'В работе',
                    'bg-green-100 text-green-700': req.status === 'Выполнена',
                    'bg-red-100 text-red-700': req.status === 'Отклонена'
                  }">
                  {{ req.status }}
                </span>
              </td>
              <td class="px-6 py-4 font-medium" :class="{
                'text-red-600': req.priority === 'Высокий',
                'text-yellow-600': req.priority === 'Средний',
                'text-green-600': req.priority === 'Низкий'
              }">{{ req.priority }}</td>
              <td class="px-6 py-4">{{ req.author }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- EMPTY STATE (Ничего не найдено) -->
    <div v-else class="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
      <div class="text-5xl mb-4">🔍</div>
      <h3 class="text-lg font-medium text-gray-900 mb-1">Заявки не найдены</h3>
      <p class="text-gray-500">Попробуйте изменить параметры поиска или фильтрации.</p>
      <button @click="resetFilters" class="mt-4 text-indigo-600 hover:text-indigo-800 font-medium">
        Сбросить всё
      </button>
    </div>

    <!-- ПАГИНАЦИЯ -->
    <div v-if="data && data.total > 6" class="mt-8 flex justify-center items-center gap-4">
      <button 
        @click="currentPage--" 
        :disabled="currentPage === 1"
        class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
      >
        ← Назад
      </button>
      <span class="text-gray-600 font-medium">
        Страница {{ currentPage }} из {{ Math.ceil(data.total / 6) }}
      </span>
      <button 
        @click="currentPage++" 
        :disabled="currentPage >= Math.ceil(data.total / 6)"
        class="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
      >
        Вперед →
      </button>
    </div>
</template>