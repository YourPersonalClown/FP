import { Train, FileAudio, Download, Users } from 'lucide-react';

/**
 * Компонент заголовка приложения в стиле РЖД
 * @param {Function} onExport - Обработчик экспорта данных
 * @param {Function} onAddNew - Обработчик добавления новых данных
 */
const Header = ({ onExport, onAddNew }) => {
  return (
    <header className="bg-dark text-white py-3 shadow-sm">
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
          <img src="src\assets\rzd.svg"></img>
            <h1 className="h4 mb-0">Анализ служебных переговоров</h1>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-danger d-flex align-items-center gap-2" onClick={onAddNew}>
              <Train size={20} />
              Новые данные
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
