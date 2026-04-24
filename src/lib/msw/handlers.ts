import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('/api/exercises', () => {
    return HttpResponse.json([])
  }),
]
