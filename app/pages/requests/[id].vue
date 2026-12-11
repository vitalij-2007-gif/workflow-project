<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Request } from '~/types'

const route = useRoute()
const requestId = Number(route.params.id)
const uiStore = useRequestUiStore()

const { data: request, error, pending } = await useFetch<Request>(`/api/requests/${requestId}`)

const newCommentText = ref('')
const errorMessage = ref('')

// Безопасная функция обновления
const updateField = async (field: string, event: Event) => {
  if (!request.value) return
  
  const target = event.target as HTMLSelectElement
  const newValue = target.value
  const oldValue = request.value[field as keyof Request] as string
  
  // 1. Optimistic Update (мгновенно меняем)
  const currentRequest = request.value as any
  currentRequest[field] = newValue
  errorMessage.value = ''

  uiStore.setLastAction({ requestId, field, oldValue, newValue })

  try {
    // 2. Отправляем на сервер
    await $fetch(`/api/requests/${requestId}`, {
      method: 'PATCH',
      body: { [field]: newValue }
    })
  } catch (err: any) {
    // 3. Rollback при ошибке
    currentRequest[field] = oldValue
    errorMessage.value = err.data?.message || 'Ошибка сервера. Изменение отменено.'
    uiStore.clearLastAction() 
  }
}

// Отмена последнего действия
const undoAction = async () => {
  if (!uiStore.lastAction || !request.value) return
  
  const { field, oldValue } = uiStore.lastAction
  
  // Вызываем наше же обновление, но передаем СТАРОЕ значение
  // При этом имитируем событие, чтобы не дублировать код
  const fakeEvent = { target: { value: oldValue } } as unknown as Event
  await updateField(field, fakeEvent)
  
  // Очищаем историю, чтобы нельзя было нажать дважды
  uiStore.clearLastAction()
}

const addComment = async () => {
  if (!newCommentText.value.trim() || !request.value) return
  const text = newCommentText.value
  newCommentText.value = ''

  if (!request.value.comments) request.value.comments = []
  
  const tempId = Date.now()
  request.value.comments.push({
    id: tempId,
    author: 'Иван Петров',
    text: text,
    date: 'Отправка...'
  })

  try {
    const savedComment = await $fetch(`/api/requests/${requestId}/comments`, {
      method: 'POST',
      body: { text }
    })
    const index = request.value.comments.findIndex(c => c.id === tempId)
    if (index !== -1) request.value.comments[index] = savedComment
  } catch (err) {
    request.value.comments = request.value.comments.filter(c => c.id !== tempId)
    errorMessage.value = 'Не удалось отправить комментарий'
  }
}
</script>

<template>
  <div>
    <NuxtLink to="/requests" class="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 mb-6 transition-colors">
      ← Назад к заявкам
    </NuxtLink>

    <div v-if="pending" class="text-center py-20">
      <div class="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
      <p class="text-gray-500">Загрузка данных...</p>
    </div>

    <div v-else-if="error" class="text-center py-20 bg-red-50 rounded-xl border border-red-200">
      <div class="text-5xl mb-4">🚫</div>
      <h2 class="text-xl font-bold text-red-800 mb-2">Заявка не найдена</h2>
    </div>

    <div v-else-if="request" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div class="lg:col-span-2 space-y-6">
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

          <div class="flex gap-2">
            <input 
              v-model="newCommentText" 
              @keyup.enter="addComment"
              type="text" 
              placeholder="Написать комментарий..." 
              class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
            <button @click="addComment" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Отправить
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative">
          <div v-if="errorMessage" class="absolute -top-4 left-0 right-0 mx-4 bg-red-100 text-red-700 text-xs p-2 rounded shadow text-center border border-red-300 z-10 transition-all">
            {{ errorMessage }}
          </div>
                    <!-- Кнопка Undo -->
          <div v-if="uiStore.lastAction && uiStore.lastAction.requestId === requestId" class="absolute -bottom-14 left-0 right-0 mx-4 bg-gray-800 text-white text-sm p-3 rounded-lg shadow-lg flex justify-between items-center z-10 transition-all">
            <span>Вы изменили {{ uiStore.lastAction.field === 'status' ? 'статус' : 'приоритет' }}</span>
            <button @click="undoAction" class="text-indigo-300 font-bold hover:text-white underline">
              Отменить
            </button>
          </div>

          <h3 class="font-bold text-gray-800 mb-4 mt-2">Детали</h3>
          
          <div class="space-y-4">
            <!-- Безопасные селекты без as HTMLSelectElement -->
            <div>
              <label class="text-sm text-gray-500 block mb-1">Статус</label>
              <select 
                :value="request.status" 
                @change="updateField('status', $event)"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-bold bg-blue-50 text-blue-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Новая">Новая</option>
                <option value="В работе">В работе</option>
                <option value="Выполнена">Выполнена</option>
                <option value="Отклонена">Отклонена</option>
              </select>
            </div>

            <div>
              <label class="text-sm text-gray-500 block mb-1">Приоритет</label>
              <select 
                :value="request.priority" 
                @change="updateField('priority', $event)"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                :class="{
                  'bg-red-50 text-red-700': request.priority === 'Высокий',
                  'bg-yellow-50 text-yellow-700': request.priority === 'Средний',
                  'bg-green-50 text-green-700': request.priority === 'Низкий'
                }"
              >
                <option value="Низкий">Низкий</option>
                <option value="Средний">Средний</option>
                <option value="Высокий">Высокий</option>
              </select>
            </div>

            <div>
              <label class="text-sm text-gray-500 block mb-1">Исполнитель</label>
              <select 
                :value="request.author" 
                @change="updateField('author', $event)"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Иван Петров">Иван Петров</option>
                <option value="Анна Смирнова">Анна Смирнова</option>
                <option value="Сергей Иванов">Сергей Иванов</option>
              </select>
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

