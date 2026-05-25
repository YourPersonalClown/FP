import { useState, useMemo } from 'react';

/**
 * Хук для управления списком переговоров
 * @param {Array} initialData - Начальные данные
 * @returns {Object} Объект с данными и методами управления
 */
export const useConversations = (initialData = []) => {
  const [conversations] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedConversation, setSelectedConversation] = useState(null);

  // Фильтрация и поиск переговоров
  const filteredConversations = useMemo(() => {
    return conversations.filter((conv) => {
      const matchesSearch = 
        conv.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
        conv.machinist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        conv.dispatcher.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = filterStatus === 'all' || conv.status === filterStatus;
      
      return matchesSearch && matchesFilter;
    });
  }, [conversations, searchTerm, filterStatus]);

  return {
    conversations: filteredConversations,
    allConversations: conversations,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    selectedConversation,
    setSelectedConversation,
  };
};

/**
 * Хук для управления воспроизведением аудио
 * @returns {Object} Объект с состоянием воспроизведения и методами управления
 */
export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const stop = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  return {
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    stop,
    setCurrentTime,
    setDuration,
  };
};
