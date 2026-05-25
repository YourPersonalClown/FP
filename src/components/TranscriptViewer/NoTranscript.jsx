import { FileAudio } from 'lucide-react';

/**
 * Компонент сообщения об отсутствии транскрипта
 */
const NoTranscript = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center p-5 text-center">
      <FileAudio size={48} className="text-muted mb-3" />
      <p className="text-muted">Транскрипт в обработке или отсутствует</p>
    </div>
  );
};

export default NoTranscript;
