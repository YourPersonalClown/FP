import ConversationItem from './ConversationItem';
import SearchFilter from './SearchFilter';

/**
 * Компонент боковой панели со списком переговоров
 * @param {Array} conversations - Список переговоров
 * @param {Object} selectedConversation - Выбранный переговор
 * @param {Function} onSelectConversation - Обработчик выбора переговора
 * @param {string} searchTerm - Поисковый запрос
 * @param {Function} onSearchChange - Обработчик изменения поиска
 * @param {string} filterStatus - Выбранный статус фильтра
 * @param {Function} onFilterChange - Обработчик изменения фильтра
 */
const Sidebar = ({
  conversations,
  selectedConversation,
  onSelectConversation,
  searchTerm,
  onSearchChange,
  filterStatus,
  onFilterChange,
}) => {
  return (
    <aside className="col-md-4 col-lg-3 bg-light border-end">
      <div className="p-3">
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          filterStatus={filterStatus}
          onFilterChange={onFilterChange}
        />

        <div className="list-group rounded-0">
          {conversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={selectedConversation?.id === conv.id}
              onClick={() => onSelectConversation(conv)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
