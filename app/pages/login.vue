<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

definePageMeta({
  layout: 'auth' // Указываем, что эта страница использует публичный лейаут (без бокового меню)
})

const router = useRouter()
const email = ref('')
const password = ref('')

const handleLogin = () => {
  // Имитация входа
  if (email.value && password.value) {
    router.push('/dashboard')
  } else {
    alert('Введите email и пароль!')
  }
}
</script>

<template>
  <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-indigo-600 mb-2">WorkFlow</h1>
      <p class="text-gray-500 text-sm">Войдите в свой аккаунт</p>
    </div>

    <form @submit.prevent="handleLogin" class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input 
          v-model="email"
          type="email" 
          placeholder="ivan@example.com"
          class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          required
        >
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
        <input 
          v-model="password"
          type="password" 
          placeholder="••••••••"
          class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          required
        >
      </div>

      <button 
        type="submit" 
        class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors focus:ring-4 focus:ring-indigo-200"
      >
        Войти
      </button>
    </form>
  </div>
</template>
