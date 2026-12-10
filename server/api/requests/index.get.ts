// server/api/requests/index.get.ts
import type { ApiResponse, Request } from '~/types'
import { allRequests } from '../../utils/data'

// Переменная allRequests подтянется автоматически из server/utils/data.ts

export default defineEventHandler((event) => {
  const query = getQuery(event)
  
  if (query.q === 'error') {
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error' })
  }
   if (query.q === '429') {
    throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
  }

  let result = [...allRequests]

  if (query.q) {
    const searchStr = String(query.q).toLowerCase()
    result = result.filter(r => r.title.toLowerCase().includes(searchStr) || r.description.toLowerCase().includes(searchStr))
  }
  if (query.status && query.status !== 'Все') result = result.filter(r => r.status === query.status)
  if (query.priority && query.priority !== 'Все') result = result.filter(r => r.priority === query.priority)
  if (query.sort === 'date_asc') result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  if (query.sort === 'date_desc') result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 6
  const paginatedData = result.slice((page - 1) * limit, (page - 1) * limit + limit)

  return new Promise<ApiResponse<Request>>((resolve) => {
    setTimeout(() => resolve({ data: paginatedData, total: result.length }), 1000)
  })
})
