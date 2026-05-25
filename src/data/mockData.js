// Моковые данные для демонстрации работы приложения
// В реальном проекте эти данные будут приходить с бэкенда

export const conversations = [
  {
    id: 1,
    date: '2024-03-27',
    time: '14:32',
    machinist: 'Иванов А.П.',
    dispatcher: 'Петров С.В.',
    route: 'Москва - Санкт-Петербург',
    duration: '45:23',
    status: 'completed',
    transcript: [
      { speaker: 'dispatcher', time: '00:00', text: 'Поезд 123, разрешаю отправку со станции Москва.' },
      { speaker: 'machinist', time: '00:05', text: 'Понял, поезд 123, отправляюсь.' },
      { speaker: 'dispatcher', time: '00:15', text: 'Внимание, на перегоне ремонтные работы, скорость не более 60 км/ч.' },
      { speaker: 'machinist', time: '00:22', text: 'Принято, скорость 60 км/ч.' },
    ],
    analysisErrors: []
  },
  {
    id: 2,
    date: '2024-03-27',
    time: '15:10',
    machinist: 'Сидоров В.К.',
    dispatcher: 'Кузнецов М.А.',
    route: 'Екатеринбург - Новосибирск',
    duration: '38:15',
    status: 'processing',
    transcript: [],
    analysisErrors: []
  },
  {
    id: 3,
    date: '2024-03-27',
    time: '16:45',
    machinist: 'Козлов Д.М.',
    dispatcher: 'Новикова Е.С.',
    route: 'Казань - Уфа',
    duration: '52:40',
    status: 'completed',
    transcript: [
      { speaker: 'dispatcher', time: '00:00', text: 'Поезд 456, следуйте до станции Казань.' },
      { speaker: 'machinist', time: '00:08', text: 'Поезд 789, понял, следую до станции Казань.' },
      { speaker: 'dispatcher', time: '00:15', text: 'Подтвердите маршрут: Казань - Уфа.' },
      { speaker: 'machinist', time: '00:20', text: 'Подтверждаю маршрут: Казань - Уфа.' },
    ],
    analysisErrors: [
      {
        type: 'Отличающиеся значения',
        severity: 'critical'
      }
    ]
  },
  {
    id: 4,
    date: '2024-03-26',
    time: '09:15',
    machinist: 'Смирнов А.А.',
    dispatcher: 'Волков И.П.',
    route: 'Москва - Нижний Новгород',
    duration: '41:30',
    status: 'error',
    transcript: [
      { speaker: 'dispatcher', time: '00:00', text: 'Машинист, подтвердите готовность к отправлению.' },
      { speaker: 'machinist', time: '00:10', text: 'Готов к отправлению.' },
      { speaker: 'dispatcher', time: '00:15', text: 'Разрешаю отправку поезду № 321.' },
      { speaker: 'machinist', time: '00:22', text: 'Понял, разрешаю отправку поезду № 321.' },
    ],
    analysisErrors: [
      {
        type: 'Не соблюдена адресность',
        severity: 'warning'
      },
      {
        type: 'Необоснованно подтверждена правильность повтора',
        severity: 'info'
      }
    ]
  },
];

export const getStatusColor = (status) => {
  switch(status) {
    case 'completed': return '#22c55e';
    case 'processing': return '#f59e0b';
    case 'error': return '#ef4444';
    default: return '#6b7280';
  }
};

export const getStatusText = (status) => {
  switch(status) {
    case 'completed': return 'Обработано';
    case 'processing': return 'Обработка';
    case 'error': return 'Ошибка';
    default: return status;
  }
};
