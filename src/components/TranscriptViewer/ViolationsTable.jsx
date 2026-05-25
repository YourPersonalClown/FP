import { CheckCircle, XCircle } from 'lucide-react';
import './ViolationsTable.css';

/**
 * Список всех возможных нарушений для проверки
 */
const VIOLATION_TYPES = [
  { id: 'addressing', label: 'Не соблюдена адресность' },
  { id: 'different_values', label: 'Отличающиеся значения' },
  { id: 'unjustified_confirmation', label: 'Необоснованно подтверждена правильность повтора' },
];

/**
 * Компонент строки таблицы нарушений
 * @param {string} violationType - Тип нарушения
 * @param {string} label - Отображаемое название нарушения
 * @param {boolean} hasViolation - Есть ли данное нарушение
 * @param {string} description - Описание нарушения (если есть)
 */
const ViolationRow = ({ violationType, label, hasViolation, description }) => {
  return (
    <tr className={`violations-table__row ${hasViolation ? 'violations-table__row--error' : 'violations-table__row--success'}`}>
      <td className="violations-table__cell violations-table__cell--label">
        {label}
      </td>
      <td className="violations-table__cell violations-table__cell--status">
        <div className="violations-table__status-wrapper">
          {hasViolation ? (
            <>
              <XCircle size={20} className="violations-table__icon violations-table__icon--error" />
              <span className="violations-table__status-text violations-table__status-text--error">присутствует</span>
            </>
          ) : (
            <>
              <CheckCircle size={20} className="violations-table__icon violations-table__icon--success" />
              <span className="violations-table__status-text violations-table__status-text--success">отсутствует</span>
            </>
          )}
        </div>
      </td>
      {hasViolation && description && (
        <td className="violations-table__cell violations-table__cell--description" colSpan={2}>
          <div className="violations-table__description">{description}</div>
        </td>
      )}
    </tr>
  );
};

/**
 * Компонент таблицы нарушений в переговорах
 * Отображает таблицу с проверками на различные нарушения
 * @param {Array} analysisErrors - Массив ошибок анализа из транскрипта
 */
const ViolationsTable = ({ analysisErrors = [] }) => {
  // Преобразуем ошибки в формат для быстрой проверки по типу
  const errorsByType = {};
  analysisErrors.forEach(error => {
    // Создаем ключ на основе типа нарушения
    let key;
    if (error.type.includes('адресност')) {
      key = 'addressing';
    } else if (error.type.includes('Отличающиеся значения') || error.type.includes('значения')) {
      key = 'different_values';
    } else if (error.type.includes('подтверждена правильность')) {
      key = 'unjustified_confirmation';
    }
    
    if (key) {
      errorsByType[key] = error;
    }
  });

  return (
    <div className="violations-table__container card border-0 shadow-sm mt-3">
      <div className="card-header bg-white border-bottom">
        <h5 className="mb-0 violations-table__title">
          Нарушения
        </h5>
      </div>
      <div className="card-body p-0">
        <table className="violations-table">
          <thead>
            <tr className="violations-table__header-row">
              <th className="violations-table__header violations-table__header--label">Тип нарушения</th>
              <th className="violations-table__header violations-table__header--status">Статус</th>
            </tr>
          </thead>
          <tbody>
            {VIOLATION_TYPES.map((violation) => {
              const error = errorsByType[violation.id];
              const hasViolation = !!error;
              
              return (
                <ViolationRow
                  key={violation.id}
                  violationType={violation.id}
                  label={violation.label}
                  hasViolation={hasViolation}
                  description={error?.description}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViolationsTable;
