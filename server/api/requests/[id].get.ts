// server/api/requests/[id].get.ts
import type { Request } from '~/types'
import { allRequests } from '../../utils/data'

export default defineEventHandler((event) => {
  const id = Number(event.context.params?.id)
  
  // allRequests автоматически подтягивается из server/utils/data.ts
  const request = allRequests.find((r: Request) => r.id === id)

  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  return request
})

