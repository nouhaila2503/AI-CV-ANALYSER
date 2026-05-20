import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UploadResume from './components/UploadResume';
import ResumeAnalysis from './components/ResumeAnalysis';
import AdminDashboard from './components/AdminDashboard';
import { FileText, Shield } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const [currentView, setCurrentView] = useState('upload'); // upload, analysis, admin
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
    setCurrentView('analysis');
  };

  const handleBackToUpload = () => {
    setCurrentView('upload');
    setAnalysisData(null);
  };

  const handleAdminView = () => {
    setCurrentView('admin');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold text-primary">AI Resume Analyzer</h1>
              </div>
              
              <nav className="flex gap-4">
                <button
                  onClick={handleBackToUpload}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    currentView === 'upload' || currentView === 'analysis'
                      ? 'bg-primary text-white'
                      : 'text-primary hover:bg-blue-50'
                  }`}
                >
                  User
                </button>
                <button
                  onClick={handleAdminView}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                    currentView === 'admin'
                      ? 'bg-primary text-white'
                      : 'text-primary hover:bg-blue-50'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Admin
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {currentView === 'upload' && (
            <UploadResume onAnalysisComplete={handleAnalysisComplete} />
          )}
          
          {currentView === 'analysis' && analysisData && (
            <ResumeAnalysis
              analysisData={analysisData}
              onBack={handleBackToUpload}
            />
          )}
          
          {currentView === 'admin' && (
            <AdminDashboard onBack={handleBackToUpload} />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600">
            <p>© 2025 AI Resume Analyzer - Built with FastAPI, React, and AI</p>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}

export default App;
