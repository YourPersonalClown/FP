import { MessageSquare } from 'lucide-react';

/**
 * Компонент строки транскрипта в стиле РЖД
 * @param {Object} line - Данные строки транскрипта
 */
const TranscriptLine = ({ line }) => {
  const speakerName = line.speaker === 'machinist' ? 'Машинист' : 'Диспетчер';
  const isMachinist = line.speaker === 'machinist';
  
  return (
    <div className={`card mb-2 border-0 ${isMachinist ? 'bg-light' : 'bg-white'}`}>
      <div className="card-body py-2">
        <div className="d-flex align-items-center gap-2 mb-2">
          <span className={`badge ${isMachinist ? 'bg-primary' : 'bg-success'}`}>
            <MessageSquare size={14} className="me-1" />
            {speakerName}
          </span>
          <span className="text-muted small">{line.time}</span>
        </div>
        <p className="mb-0">{line.text}</p>
      </div>
    </div>
  );
};

export default TranscriptLine;
