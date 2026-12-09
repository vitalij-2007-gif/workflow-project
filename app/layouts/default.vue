<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Боковое меню -->
    <aside class="w-64 bg-white border-r border-gray-200 hidden md:block">
      <div class="p-6">
        <h1 class="text-xl font-bold text-indigo-600">WorkFlow</h1>
      </div>
      <nav class="mt-6 space-y-1 px-4">
        <NuxtLink to="/dashboard" class="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-md">Дашборд</NuxtLink>
        <NuxtLink to="/requests" class="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-md">Заявки</NuxtLink>
        <NuxtLink to="/profile" class="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-md">Профиль</NuxtLink>
      </nav>
    </aside>

    <!-- Основной контент -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <header class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 class="text-lg font-semibold text-gray-800">Панель управления</h2>
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-500">Иван Петров</span>
          <div class="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">ИП</div>
        </div>
      </header>
      
      <main class="flex-1 overflow-y-auto p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
