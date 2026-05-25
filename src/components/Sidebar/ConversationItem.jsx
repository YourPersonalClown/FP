import { Train, Clock } from 'lucide-react';
import { getStatusColor, getStatusText } from '../../data/mockData';

/**
 * Компонент элемента списка переговоров в стиле РЖД
 * @param {Object} conversation - Данные переговора
 * @param {boolean} isActive - Активен ли элемент
 * @param {Function} onClick - Обработчик клика
 */
const ConversationItem = ({ conversation, isActive, onClick }) => {
  return (
    <div
      className={`list-group-item list-group-item-action border-0 py-3 ${isActive ? 'active bg-danger' : 'bg-light'}`}
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="d-flex justify-content-between align-items-start mb-2">
        <span className="fw-bold">{conversation.route}</span>
        <span 
          className="badge"
          style={{ backgroundColor: getStatusColor(conversation.status) }}
        >
          {getStatusText(conversation.status)}
        </span>
      </div>
      <div className="d-flex flex-column gap-1">
        <div className="d-flex gap-3 small">
          <span><Train size={14} className="me-1" />{conversation.machinist}</span>
          <span>📡 {conversation.dispatcher}</span>
        </div>
        <div className="d-flex gap-3 small text-muted">
          <span><Clock size={14} className="me-1" />{conversation.date} {conversation.time}</span>
          <span>⏱ {conversation.duration}</span>
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;
