import { useState } from 'react'
import { conversations as mockConversations } from './data/mockData'
import { useConversations, useAudioPlayer } from './hooks/useConversations'
import { Header, Sidebar, TranscriptViewer } from './components'
import { exportTranscript, uploadAudioForTranscription } from './services/conversationService'
import UploadPage from './pages/UploadPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('list') // 'list' | 'upload'
  
  const {
    conversations,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    selectedConversation,
    setSelectedConversation,
  } = useConversations(mockConversations)

  const { isPlaying, togglePlay } = useAudioPlayer()

  const handleExport = async () => {
    if (selectedConversation) {
      await exportTranscript(selectedConversation, 'txt')
    }
  }

  const handleAddNew = () => {
    setCurrentPage('upload')
  }

  const handleUploadComplete = (uploadData) => {
    console.log('Загруженные данные:', uploadData)
    // Здесь будет логика добавления новой записи в список
    setCurrentPage('list')
  }

  const handleBackToList = () => {
    setCurrentPage('list')
  }

  // Если текущая страница - загрузка
  if (currentPage === 'upload') {
    return <UploadPage onUploadComplete={handleUploadComplete} onBack={handleBackToList} />
  }

  // Страница списка переговоров (основная)
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Header onExport={handleExport} onAddNew={handleAddNew} />

      <div className="container-fluid flex-grow-1">
        <div className="row h-100 g-0">
          <Sidebar
            conversations={conversations}
            selectedConversation={selectedConversation}
            onSelectConversation={setSelectedConversation}
            searchTerm={searchTerm}
            onSearchChange={(e) => setSearchTerm(e.target.value)}
            filterStatus={filterStatus}
            onFilterChange={(e) => setFilterStatus(e.target.value)}
          />

          <TranscriptViewer
            selectedConversation={selectedConversation}
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
          />
        </div>
      </div>
    </div>
  )
}

export default App
