import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { analyzeResume } from '../services/api';

function UploadResume({ onAnalysisComplete }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const mutation = useMutation({
    mutationFn: analyzeResume,
    onSuccess: (data) => {
      onAnalysisComplete(data);
      setSelectedFile(null);
    },
    onError: (error) => {
      alert('Error analyzing resume: ' + (error.response?.data?.detail || error.message));
    },
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    } else {
      alert('Please select a PDF file');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        setSelectedFile(file);
      } else {
        alert('Please select a PDF file');
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedFile) {
      mutation.mutate(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary mb-2">Upload Your Resume</h2>
          <p className="text-gray-600">Get AI-powered analysis and recommendations</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              dragActive ? 'border-primary bg-blue-50' : 'border-gray-300 hover:border-primary'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              disabled={mutation.isPending}
            />
            
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="flex flex-col items-center space-y-4">
                {selectedFile ? (
                  <>
                    <FileText className="w-16 h-16 text-secondary" />
                    <p className="text-lg font-medium text-gray-700">{selectedFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-16 h-16 text-gray-400" />
                    <p className="text-lg font-medium text-gray-700">
                      Drop your resume here or click to browse
                    </p>
                    <p className="text-sm text-gray-500">PDF files only (Max 10MB)</p>
                  </>
                )}
              </div>
            </label>
          </div>

          {selectedFile && (
            <div className="mt-6 flex gap-4">
              <button
                type="submit"
                disabled={mutation.isPending}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Resume'
                )}
              </button>
              
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                disabled={mutation.isPending}
                className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Clear
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default UploadResume;
