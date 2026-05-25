/**
 * Утилиты для форматирования и обработки данных
 */

/**
 * Форматирование даты в читаемый вид
 * @param {string} dateStr - Строка даты
 * @returns {string} Отформатированная дата
 */
export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

/**
 * Форматирование времени из секунд в MM:SS
 * @param {number} seconds - Количество секунд
 * @returns {string} Отформатированное время
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Форматирование длительности из строки вида "HH:MM:SS" или "MM:SS"
 * @param {string} durationStr - Строка длительности
 * @returns {string} Человекочитаемая длительность
 */
export const formatDuration = (durationStr) => {
  const parts = durationStr.split(':');
  if (parts.length === 2) {
    return `${parts[0]} мин ${parts[1]} сек`;
  } else if (parts.length === 3) {
    return `${parts[0]} ч ${parts[1]} мин ${parts[2]} сек`;
  }
  return durationStr;
};

/**
 * Поиск в массиве переговоров по нескольким полям
 * @param {Array} conversations - Массив переговоров
 * @param {string} searchTerm - Поисковый запрос
 * @returns {Array} Отфильтрованный массив
 */
export const searchConversations = (conversations, searchTerm) => {
  if (!searchTerm.trim()) {
    return conversations;
  }
  
  const term = searchTerm.toLowerCase();
  return conversations.filter(conv => 
    conv.route.toLowerCase().includes(term) ||
    conv.machinist.toLowerCase().includes(term) ||
    conv.dispatcher.toLowerCase().includes(term)
  );
};

/**
 * Фильтрация переговоров по статусу
 * @param {Array} conversations - Массив переговоров
 * @param {string} status - Статус для фильтрации
 * @returns {Array} Отфильтрованный массив
 */
export const filterByStatus = (conversations, status) => {
  if (status === 'all') {
    return conversations;
  }
  return conversations.filter(conv => conv.status === status);
};

/**
 * Группировка переговоров по дате
 * @param {Array} conversations - Массив переговоров
 * @returns {Object} Объект с группировкой по датам
 */
export const groupConversationsByDate = (conversations) => {
  return conversations.reduce((groups, conv) => {
    const date = conv.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(conv);
    return groups;
  }, {});
};
