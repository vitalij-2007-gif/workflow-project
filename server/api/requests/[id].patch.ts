// server/api/requests/[id].patch.ts
import { allRequests } from '~~/server/utils/data'

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id)
  const body = await readBody(event)
  const request = allRequests.find(r => r.id === id)

  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  // Имитация ошибки 409 (Конфликт) для проверки Rollback
  if (body.priority === 'Высокий' && request.status === 'Выполнена') {
    throw createError({ statusCode: 409, statusMessage: 'Нельзя менять приоритет выполненной заявки' })
  }

  // Обновляем поля
  if (body.status) request.status = body.status
  if (body.priority) request.priority = body.priority
  if (body.author) request.author = body.author // Пока используем автора как "исполнителя"

  // Имитируем задержку сети
  await new Promise(resolve => setTimeout(resolve, 500))

  return request
})
