/**
 * Сервис для работы с переговорами
 * В реальном проекте здесь будут API вызовы к бэкенду
 */

const API_BASE_URL = '/api/conversations';

/**
 * Получить список всех переговоров
 * @returns {Promise<Array>} Список переговоров
 */
export const fetchConversations = async () => {
  // TODO: Заменить на реальный API вызов
  // const response = await fetch(API_BASE_URL);
  // return response.json();
  
  // Имитация задержки сети
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Возвращаем моковые данные для разработки
  const { conversations } = await import('../data/mockData.js');
  return conversations;
};

/**
 * Получить переговор по ID
 * @param {number} id - ID переговора
 * @returns {Promise<Object>} Данные переговора
 */
export const fetchConversationById = async (id) => {
  // TODO: Заменить на реальный API вызов
  // const response = await fetch(`${API_BASE_URL}/${id}`);
  // return response.json();
  
  const { conversations } = await import('../data/mockData.js');
  return conversations.find(conv => conv.id === id) || null;
};

/**
 * Экспорт транскрипта в файл
 * @param {Object} conversation - Данные переговора
 * @param {string} format - Формат экспорта (txt, json)
 */
export const exportTranscript = async (conversation, format = 'txt') => {
  console.log(`Экспорт транскрипта в формате ${format}:`, conversation);
  // TODO: Реализовать логику экспорта
};

/**
 * Загрузка новых данных для транскрибации
 * @param {File} audioFile - Аудиофайл
 * @returns {Promise<Object>} Результат загрузки
 */
export const uploadAudioForTranscription = async (audioFile) => {
  console.log('Загрузка аудиофайла:', audioFile.name);
  // TODO: Реализовать загрузку файла на сервер
  return { success: true, id: Date.now() };
};
