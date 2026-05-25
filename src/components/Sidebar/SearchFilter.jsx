import { Search, Filter } from 'lucide-react';

/**
 * Компонент панели поиска и фильтрации в стиле РЖД
 * @param {string} searchTerm - Поисковый запрос
 * @param {Function} onSearchChange - Обработчик изменения поиска
 * @param {string} filterStatus - Выбранный статус фильтра
 * @param {Function} onFilterChange - Обработчик изменения фильтра
 */
const SearchFilter = ({ searchTerm, onSearchChange, filterStatus, onFilterChange }) => {
  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="row g-2">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-danger text-white">
                <Search size={18} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Поиск переговоров..."
                value={searchTerm}
                onChange={onSearchChange}
              />
            </div>
          </div>
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-danger text-white">
                <Filter size={18} />
              </span>
              <select 
                className="form-select"
                value={filterStatus} 
                onChange={onFilterChange}
              >
                <option value="all">Все статусы</option>
                <option value="completed">Обработано</option>
                <option value="processing">В обработке</option>
                <option value="error">С ошибками</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
