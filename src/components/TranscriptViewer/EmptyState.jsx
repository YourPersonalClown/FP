import { MessageSquare } from 'lucide-react';

/**
 * Компонент пустого состояния (когда ничего не выбрано)
 */
const EmptyState = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center h-100 text-center p-5">
      <MessageSquare size={64} className="text-muted mb-3" />
      <h2 className="h4 text-muted">Выберите переговоры для просмотра</h2>
      <p className="text-muted">Транскрибация диалогов машиниста и диспетчера</p>
    </div>
  );
};

export default EmptyState;
