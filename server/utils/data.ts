// server/utils/data.ts
import type { Request } from '~/types'

export const allRequests: Request[] = [
  { 
    id: 1, 
    title: 'Настроить VPN для удаленщиков', 
    status: 'Новая', 
    priority: 'Высокий', 
    date: '2023-10-25', 
    author: 'Иван Петров', 
    description: 'Нужно выдать доступ 5 новым сотрудникам.',
    comments: [
      { id: 1, author: 'Анна Смирнова', text: 'Список сотрудников актуален?', date: '2023-10-25 10:30' },
      { id: 2, author: 'Иван Петров', text: 'Да, всё верно.', date: '2023-10-25 11:15' }
    ],
    timeline: [
      { id: 1, title: 'Заявка создана', date: '2023-10-25 10:00', completed: true },
      { id: 2, title: 'Взята в работу', date: '2023-10-25 10:15', completed: true },
      { id: 3, title: 'Ожидает выполнения', date: '', completed: false }
    ]
  },
  { id: 2, title: 'Заказать канцелярию', status: 'В работе', priority: 'Низкий', date: '2023-10-24', author: 'Анна Смирнова', description: 'Бумага А4, ручки, блокноты.', comments: [], timeline: [] },
  { id: 3, title: 'Починить принтер в 304 кабинете', status: 'Новая', priority: 'Средний', date: '2023-10-26', author: 'Сергей Иванов', description: 'Замяло бумагу, не можем достать.', comments: [], timeline: [] },
  { id: 4, title: 'Обновить лицензию на Figma', status: 'Выполнена', priority: 'Высокий', date: '2023-10-20', author: 'Мария К.', description: 'Оплатить тариф Professional на год.', comments: [], timeline: [] },
  { id: 5, title: 'Провести собеседование с Junior', status: 'В работе', priority: 'Средний', date: '2023-10-27', author: 'Алексей С.', description: 'Забронировать переговорку на 14:00.', comments: [], timeline: [] },
  { id: 6, title: 'Настроить доступ к базе данных', status: 'Отклонена', priority: 'Низкий', date: '2023-10-22', author: 'Дмитрий В.', description: 'Нет обоснования для доступа.', comments: [], timeline: [] },
  { id: 7, title: 'Сделать корпоративные бейджи', status: 'Новая', priority: 'Средний', date: '2023-10-28', author: 'Ольга Н.', description: '10 штук для новых сотрудников.', comments: [], timeline: [] },
  { id: 8, title: 'Настроить CRM интеграцию', status: 'В работе', priority: 'Высокий', date: '2023-10-21', author: 'Павел Т.', description: 'Подключить Bitrix24 к сайту.', comments: [], timeline: [] },
  { id: 9, title: 'Купить кофе в офис', status: 'Выполнена', priority: 'Низкий', date: '2023-10-23', author: 'Елена С.', description: 'Зерна Arabica 5 кг.', comments: [], timeline: [] },
  { id: 10, title: 'Разработать лендинг для акции', status: 'Новая', priority: 'Высокий', date: '2023-10-29', author: 'Игорь Л.', description: 'Дизайн уже готов, нужна верстка.', comments: [], timeline: [] },
  { id: 11, title: 'Оплатить интернет', status: 'Выполнена', priority: 'Высокий', date: '2023-10-19', author: 'Бухгалтерия', description: 'Счет за октябрь.', comments: [], timeline: [] },
  { id: 12, title: 'Настроить резервное копирование', status: 'В работе', priority: 'Средний', date: '2023-10-30', author: 'Артем К.', description: 'Настроить бэкапы раз в сутки.', comments: [], timeline: [] },
];

