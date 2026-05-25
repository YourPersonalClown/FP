import { AlertTriangle, XCircle, AlertCircle } from 'lucide-react';

/**
 * Компонент отображения отдельной ошибки анализа
 * @param {Object} error - Объект ошибки
 * @param {string} error.type - Тип ошибки
 * @param {string} error.description - Описание ошибки
 * @param {string} error.severity - Степень серьезности (critical, warning, info)
 */
const AnalysisErrorItem = ({ error }) => {
  const getIcon = () => {
    switch (error.severity) {
      case 'critical':
        return <XCircle size={20} className="text-danger" />;
      case 'warning':
        return <AlertTriangle size={20} className="text-warning" />;
      default:
        return <AlertCircle size={20} className="text-info" />;
    }
  };

  const getBgClass = () => {
    switch (error.severity) {
      case 'critical':
        return 'bg-danger bg-opacity-10 border-danger';
      case 'warning':
        return 'bg-warning bg-opacity-10 border-warning';
      default:
        return 'bg-info bg-opacity-10 border-info';
    }
  };

  return (
    <div className={`card border ${getBgClass()} mb-2`}>
      <div className="card-body p-3">
        <div className="d-flex align-items-start gap-3">
          <div className="mt-1">{getIcon()}</div>
          <div>
            <h6 className="mb-1 fw-semibold">{error.type}</h6>
            <p className="mb-0 small text-muted">{error.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Компонент отображения результатов анализа переговоров
 * @param {Array} errors - Массив ошибок анализа
 */
const AnalysisResults = ({ errors = [] }) => {
  if (!errors || errors.length === 0) {
    return (
      <div className="card border-0 shadow-sm mt-3">
        <div className="card-body">
          <div className="alert alert-success d-flex align-items-center" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <div>
              <strong>Ошибок не обнаружено</strong>
              <p className="mb-0 small">Все правила переговоров соблюдены</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const criticalErrors = errors.filter(e => e.severity === 'critical');
  const warnings = errors.filter(e => e.severity === 'warning');
  const info = errors.filter(e => e.severity === 'info');

  return (
    <div className="card border-0 shadow-sm mt-3">
      <div className="card-header bg-white border-bottom">
        <h5 className="mb-0 d-flex align-items-center gap-2">
          <AlertTriangle size={20} className="text-warning" />
          Результаты анализа
          <span className="badge bg-danger ms-2">{criticalErrors.length}</span>
          <span className="badge bg-warning text-dark ms-1">{warnings.length}</span>
          <span className="badge bg-info text-dark ms-1">{info.length}</span>
        </h5>
      </div>
      <div className="card-body">
        {criticalErrors.length > 0 && (
          <div className="mb-3">
            <h6 className="text-danger fw-semibold mb-2">Критические ошибки</h6>
            {criticalErrors.map((error, index) => (
              <AnalysisErrorItem key={`critical-${index}`} error={error} />
            ))}
          </div>
        )}
        
        {warnings.length > 0 && (
          <div className="mb-3">
            <h6 className="text-warning fw-semibold mb-2">Предупреждения</h6>
            {warnings.map((error, index) => (
              <AnalysisErrorItem key={`warning-${index}`} error={error} />
            ))}
          </div>
        )}
        
        {info.length > 0 && (
          <div>
            <h6 className="text-info fw-semibold mb-2">Информация</h6>
            {info.map((error, index) => (
              <AnalysisErrorItem key={`info-${index}`} error={error} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisResults;
