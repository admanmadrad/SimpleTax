import React, { useState, useEffect } from 'react';
import { Dropzone } from '../components/Dropzone';
import { uploadFile, getClientDocuments } from '../services/mockBackend';
import { TaxDocument } from '../types';
import { FileText, Clock, CheckCircle } from 'lucide-react';

// Hardcoded for prototype demonstration
const DEMO_CLIENT_ID = "CPA-CLIENT-8821";

export const ClientUpload: React.FC = () => {
  const [documents, setDocuments] = useState<TaxDocument[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    const docs = await getClientDocuments(DEMO_CLIENT_ID);
    setDocuments(docs);
  };

  const handleUpload = async (file: File) => {
    setIsUploading(true);
    setUploadSuccess(false);
    try {
      await uploadFile(DEMO_CLIENT_ID, file);
      await loadDocuments();
      setUploadSuccess(true);
      // Reset success message after 3 seconds
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to upload document. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Client Document Portal
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Securely upload your tax documents for review.
          </p>
          <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
            Client ID: {DEMO_CLIENT_ID}
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-10">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Upload New Document</h2>
          <Dropzone onFileSelect={handleUpload} isUploading={isUploading} />
          
          {uploadSuccess && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-center text-green-700 animate-in fade-in slide-in-from-top-2">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="font-medium">Document uploaded successfully!</span>
            </div>
          )}
        </div>

        {/* List Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
            <h3 className="text-lg font-medium text-slate-900">Your Uploaded Documents</h3>
          </div>
          
          {documents.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>No documents uploaded yet.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {documents.map((doc) => (
                <li key={doc._id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <FileText className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 truncate max-w-xs sm:max-w-sm">
                        {doc.fileName}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1">
                        <span>{formatSize(doc.fileSize)}</span>
                        <span>&bull;</span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {formatDate(doc.uploadDate)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${doc.status === 'Uploaded' ? 'bg-yellow-100 text-yellow-800' : 
                        doc.status === 'Reviewing' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {doc.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
};