// app/types/index.ts

export interface Request {
  id: number;
  title: string;
  status: 'Новая' | 'В работе' | 'Выполнена' | 'Отклонена';
  priority: 'Низкий' | 'Средний' | 'Высокий';
  date: string;
  author: string;
  description: string;
  // По заданию: "устойчивое отображение при отсутствии необязательного поля"
  comments?: { id: number; author: string; text: string; date: string }[];
  timeline?: { id: number; title: string; date: string; completed: boolean }[];
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
}
