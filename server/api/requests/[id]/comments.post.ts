// server/api/requests/[id]/comments.post.ts
import { allRequests } from '~~/server/utils/data'

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id)
  const body = await readBody(event)
  const request = allRequests.find(r => r.id === id)

  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  if (!request.comments) request.comments = []

  const newComment = {
    id: Date.now(),
    author: 'Иван Петров',
    text: body.text,
    date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }
  
  request.comments.push(newComment)
  return newComment
})
