import { useState } from 'react';
import { Train, Pause, Users, Clock } from 'lucide-react';
import TranscriptLine from './TranscriptLine';
import NoTranscript from './NoTranscript';
import EmptyState from './EmptyState';
import ViolationsTable from './ViolationsTable';

/**
 * Компонент заголовка просмотрщика транскрипта в стиле РЖД
 * @param {Object} conversation - Данные переговора
 * @param {boolean} isPlaying - Статус воспроизведения
 * @param {Function} onTogglePlay - Обработчик переключения воспроизведения
 */
const TranscriptHeader = ({ conversation, isPlaying, onTogglePlay }) => {
  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="h4 mb-2">{conversation.route}</h2>
            <div className="d-flex gap-3 text-muted small">
              <span className="d-flex align-items-center gap-1">
                <Users size={16} /> {conversation.machinist} ↔ {conversation.dispatcher}
              </span>
              <span className="d-flex align-items-center gap-1">
                <Clock size={16} /> {conversation.date} {conversation.time}
              </span>
            </div>
          </div>
          <button 
            className={`btn ${isPlaying ? 'btn-warning' : 'btn-danger'} d-flex align-items-center gap-2`}
            onClick={onTogglePlay}
          >
            {isPlaying ? <Pause size={24} /> : <Train size={24} />}
            {isPlaying ? 'Пауза' : 'Воспроизвести'}
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Компонент содержимого транскрипта
 * @param {Array} transcript - Массив строк транскрипта
 * @param {Array} analysisErrors - Массив ошибок анализа
 */
const TranscriptContent = ({ transcript, analysisErrors }) => {
  if (transcript.length === 0) {
    return <NoTranscript />;
  }

  return (
    <>
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-column gap-2">
            {transcript.map((line, index) => (
              <TranscriptLine key={index} line={line} />
            ))}
          </div>
        </div>
      </div>
      <ViolationsTable analysisErrors={analysisErrors} />
    </>
  );
};

/**
 * Основной компонент просмотрщика транскриптов
 * @param {Object} selectedConversation - Выбранный переговор
 * @param {boolean} isPlaying - Статус воспроизведения
 * @param {Function} onTogglePlay - Обработчик переключения воспроизведения
 */
const TranscriptViewer = ({ selectedConversation, isPlaying, onTogglePlay }) => {
  if (!selectedConversation) {
    return (
      <main className="col-md-8 col-lg-9 bg-white">
        <EmptyState />
      </main>
    );
  }

  return (
    <main className="col-md-8 col-lg-9 p-4 bg-white overflow-auto">
      <TranscriptHeader
        conversation={selectedConversation}
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
      />
      <TranscriptContent 
        transcript={selectedConversation.transcript} 
        analysisErrors={selectedConversation.analysisErrors || []} 
      />
    </main>
  );
};

export default TranscriptViewer;
