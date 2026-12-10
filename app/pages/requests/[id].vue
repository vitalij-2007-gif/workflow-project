<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Request } from '~/types'

const route = useRoute()
const requestId = route.params.id

const { data: request, error, pending } = await useFetch<Request>(`/api/requests/${requestId}`)

const newCommentText = ref('')

const addComment = () => {
  if (!newCommentText.value.trim() || !request.value) return
  
  if (!request.value.comments) request.value.comments = []
  
  request.value.comments.push({
    id: Date.now(),
    author: 'Иван Петров',
    text: newCommentText.value,
    date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  })
  
  newCommentText.value = ''
}
</script>

<template>
  <div>
    <!-- Назад к списку (всегда видим) -->
    <NuxtLink to="/requests" class="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 mb-6 transition-colors">
      ← Назад к заявкам
    </NuxtLink>

    <!-- 1. Состояние загрузки (Loading) -->
    <div v-if="pending" class="text-center py-20">
      <div class="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
      <p class="text-gray-500">Загрузка данных...</p>
    </div>

    <!-- 2. Состояние ошибки (Error State) -->
    <div v-else-if="error" class="text-center py-20 bg-red-50 rounded-xl border border-red-200">
      <div class="text-5xl mb-4">🚫</div>
      <h2 class="text-xl font-bold text-red-800 mb-2">Заявка не найдена</h2>
      <p class="text-red-600">Возможно, она была удалена или вы перешли по неверной ссылке.</p>
    </div>

    <!-- 3. Успешная загрузка (Success State) -->
    <div v-else-if="request" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Левая колонка -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Карточка с описанием -->
        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div class="flex justify-between items-start mb-4">
            <h1 class="text-2xl font-bold text-gray-900">{{ request.title }}</h1>
            <span class="text-sm font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
              #{{ request.id }}
            </span>
          </div>
          
          <div class="flex flex-wrap gap-4 mb-6 text-sm text-gray-500 border-b border-gray-100 pb-4">
            <span>👤 Автор: <span class="font-medium text-gray-800">{{ request.author }}</span></span>
            <span>📅 Дата: <span class="font-medium text-gray-800">{{ request.date }}</span></span>
          </div>

          <h3 class="font-semibold text-gray-800 mb-2">Описание</h3>
          <p class="text-gray-600 whitespace-pre-line">{{ request.description }}</p>
        </div>

        <!-- Блок комментариев -->
        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 class="text-lg font-bold text-gray-800 mb-4">Комментарии ({{ request.comments?.length || 0 }})</h3>
          
          <div class="space-y-4 mb-6">
            <div v-if="!request.comments || request.comments.length === 0" class="text-gray-500 text-sm italic">
              Пока нет комментариев. Будьте первым!
            </div>
            <div v-for="comment in request.comments" :key="comment.id" class="flex gap-3">
              <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold shrink-0">
                {{ comment.author.charAt(0) }}
              </div>
              <div class="bg-gray-50 p-3 rounded-lg w-full">
                <div class="flex justify-between items-center mb-1">
                  <span class="font-semibold text-sm text-gray-800">{{ comment.author }}</span>
                  <span class="text-xs text-gray-400">{{ comment.date }}</span>
                </div>
                <p class="text-gray-600 text-sm">{{ comment.text }}</p>
              </div>
            </div>
          </div>

          <!-- Форма добавления -->
          <div class="flex gap-2">
            <input 
              v-model="newCommentText" 
              @keyup.enter="addComment"
              type="text" 
              placeholder="Написать комментарий..." 
              class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
            <button 
              @click="addComment"
              class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Отправить
            </button>
          </div>
        </div>
      </div>

      <!-- Правая колонка (Статус и Таймлайн) -->
      <div class="space-y-6">
        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 class="font-bold text-gray-800 mb-4">Детали</h3>
          <div class="space-y-4">
            <div>
              <span class="text-sm text-gray-500 block mb-1">Статус</span>
              <span class="font-bold px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                {{ request.status }}
              </span>
            </div>
            <div>
              <span class="text-sm text-gray-500 block mb-1">Приоритет</span>
              <span class="font-bold px-3 py-1 rounded-full text-sm" 
                :class="{
                  'bg-red-100 text-red-700': request.priority === 'Высокий',
                  'bg-yellow-100 text-yellow-700': request.priority === 'Средний',
                  'bg-green-100 text-green-700': request.priority === 'Низкий'
                }">
                {{ request.priority }}
              </span>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 class="font-bold text-gray-800 mb-4">История заявки</h3>
          <div class="relative border-l border-gray-200 ml-3 space-y-6 pb-2">
            <div v-for="event in request.timeline" :key="event.id" class="ml-6">
              <span class="absolute -left-1.5 mt-1.5 w-3 h-3 rounded-full border-2 border-white" 
                    :class="event.completed ? 'bg-indigo-600' : 'bg-gray-300'">
              </span>
              <h4 class="text-sm font-semibold text-gray-800">{{ event.title }}</h4>
              <p class="text-xs text-gray-500 mt-1">{{ event.date || 'Ожидается...' }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
