import { useState } from 'react';
import { Upload, Mic, StopCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import './UploadPage.css';

/**
 * Страница загрузки переговоров
 * Позволяет загрузить аудиофайл или записать через микрофон
 */
const UploadPage = ({ onUploadComplete, onBack }) => {
  const [uploadMode, setUploadMode] = useState(null); // 'file' | 'record' | null
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  let mediaRecorderRef = null;
  let audioChunksRef = [];
  let recordingIntervalRef = null;

  // Обработка загрузки файла
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioBlob(file);
      setAudioUrl(url);
      setUploadMode('file');
    }
  };

  // Начало записи с микрофона
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef = new MediaRecorder(stream);
      audioChunksRef = [];

      mediaRecorderRef.ondataavailable = (event) => {
        audioChunksRef.push(event.data);
      };

      mediaRecorderRef.onstop = () => {
        const blob = new Blob(audioChunksRef, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
      };

      mediaRecorderRef.start();
      setIsRecording(true);
      setRecordingTime(0);

      recordingIntervalRef = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Ошибка доступа к микрофону:', error);
      alert('Не удалось получить доступ к микрофону. Проверьте разрешения.');
    }
  };

  // Остановка записи
  const stopRecording = () => {
    if (mediaRecorderRef && isRecording) {
      mediaRecorderRef.stop();
      mediaRecorderRef.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      clearInterval(recordingIntervalRef);
    }
  };

  // Форматирование времени записи
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Отправка на сервер
  const handleSubmit = async () => {
    if (!audioBlob) return;

    setIsUploading(true);
    
    // Имитация загрузки на сервер
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
      
      setTimeout(() => {
        if (onUploadComplete) {
          onUploadComplete({
            audioBlob,
            audioUrl,
            fileName: uploadMode === 'file' ? audioBlob.name : `recording_${Date.now()}.wav`
          });
        }
      }, 1500);
    }, 2000);
  };

  // Сброс состояния
  const handleReset = () => {
    setUploadMode(null);
    setAudioBlob(null);
    setAudioUrl(null);
    setUploadSuccess(false);
    setRecordingTime(0);
  };

  return (
    <div className="upload-page">
      <div className="upload-container">
        {/* Заголовок */}
        <div className="upload-header">
          <button 
            className="btn-back" 
            onClick={onBack}
          >
            <ArrowLeft size={20} />
            Назад
          </button>
          <h2>Загрузка переговоров</h2>
        </div>

        {uploadSuccess ? (
          /* Успешная загрузка */
          <div className="upload-card">
            <div className="upload-card-body success-state">
              <CheckCircle size={64} className="success-icon" />
              <h4 className="success-title">Загрузка завершена!</h4>
              <p className="success-text">Аудиозапись успешно отправлена на обработку</p>
            </div>
          </div>
        ) : (
          <>
            {!uploadMode ? (
              /* Выбор режима загрузки */
              <div className="upload-card">
                <div className="upload-card-body">
                  <h5 className="card-title">Выберите способ загрузки</h5>
                  
                  <div className="upload-options">
                    <label className="upload-option-card file-upload">
                      <Upload size={32} />
                      <div className="option-content">
                        <div className="option-title">Загрузить файл</div>
                        <small className="option-subtitle">MP3, WAV, OGG</small>
                      </div>
                      <input 
                        type="file" 
                        accept="audio/*" 
                        onChange={handleFileUpload}
                        className="file-input"
                      />
                    </label>

                    <button 
                      className="upload-option-card record-upload"
                      onClick={() => setUploadMode('record')}
                    >
                      <Mic size={32} />
                      <div className="option-content">
                        <div className="option-title">Записать через микрофон</div>
                        <small className="option-subtitle">Запись в реальном времени</small>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            ) : uploadMode === 'file' ? (
              /* Режим загрузки файла */
              <div className="upload-card">
                <div className="upload-card-body">
                  <h5 className="card-title">Загруженный файл</h5>
                  
                  {audioUrl && (
                    <audio controls src={audioUrl} className="audio-player" />
                  )}
                  
                  <div className="file-info">
                    <strong>Файл:</strong> {audioBlob?.name}<br />
                    <strong>Размер:</strong> {(audioBlob?.size / 1024 / 1024).toFixed(2)} MB
                  </div>

                  <div className="button-group">
                    <button 
                      className="btn-secondary-custom" 
                      onClick={handleReset}
                    >
                      Выбрать другой файл
                    </button>
                    <button 
                      className="btn-primary-custom"
                      onClick={handleSubmit}
                      disabled={isUploading}
                    >
                      {isUploading ? (
                        <>
                          <span className="spinner" />
                          Загрузка...
                        </>
                      ) : (
                        'Отправить на обработку'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Режим записи через микрофон */
              <div className="upload-card">
                <div className="upload-card-body">
                  <h5 className="card-title">Запись с микрофона</h5>
                  
                  <div className="recording-section">
                    <div className="recording-timer">
                      {formatTime(recordingTime)}
                    </div>
                    
                    {audioUrl && !isRecording ? (
                      <audio controls src={audioUrl} className="audio-player" />
                    ) : (
                      <div className="recording-status">
                        {isRecording ? (
                          <div className="recording-active">
                            <div className="spinner-large" />
                            <div>Идет запись...</div>
                          </div>
                        ) : (
                          <div className="recording-inactive">
                            Нажмите "Начать запись" для старта
                          </div>
                        )}
                      </div>
                    )}

                    <div className="button-group-center">
                      {!isRecording && !audioUrl && (
                        <button 
                          className="btn-record-start"
                          onClick={startRecording}
                        >
                          <Mic size={24} />
                          Начать запись
                        </button>
                      )}
                      
                      {isRecording && (
                        <button 
                          className="btn-record-stop"
                          onClick={stopRecording}
                        >
                          <StopCircle size={24} />
                          Остановить запись
                        </button>
                      )}
                      
                      {!isRecording && audioUrl && (
                        <>
                          <button 
                            className="btn-secondary-custom"
                            onClick={handleReset}
                          >
                            Записать заново
                          </button>
                          <button 
                            className="btn-primary-custom"
                            onClick={handleSubmit}
                            disabled={isUploading}
                          >
                            {isUploading ? (
                              <>
                                <span className="spinner" />
                                Загрузка...
                              </>
                            ) : (
                              'Отправить на обработку'
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UploadPage;
