import { TaxDocument, DocumentStatus } from '../types';

// specific simulation delay to make it feel real
const SIMULATION_DELAY = 800;

/**
 * SIMULATION NOTE:
 * In a real Next.js + Vercel deployment, this file would be replaced by server-side API routes.
 * 
 * 1. File Upload: would use `@vercel/blob` SDK's `put` method.
 * 2. Database: would use `mongoose` models to connect to MongoDB Atlas.
 * 
 * For this client-side prototype, we use localStorage to persist data so the user
 * can test the full flow immediately.
 */

const STORAGE_KEY = 'securetax_documents_v1';

// Helper to get docs from local storage
const getStoredDocs = (): TaxDocument[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

// Helper to save docs
const saveStoredDocs = (docs: TaxDocument[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
};

export const uploadFile = async (clientId: string, file: File): Promise<TaxDocument> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, SIMULATION_DELAY));

  // Create a fake Blob URL (in a real app, this is the URL returned by Vercel Blob)
  const blobUrl = URL.createObjectURL(file);

  const newDoc: TaxDocument = {
    _id: Math.random().toString(36).substr(2, 9),
    clientId,
    fileName: file.name,
    fileSize: file.size,
    fileType: file.type,
    blobUrl: blobUrl,
    uploadDate: new Date().toISOString(),
    status: DocumentStatus.UPLOADED,
  };

  const currentDocs = getStoredDocs();
  saveStoredDocs([newDoc, ...currentDocs]);

  return newDoc;
};

export const getClientDocuments = async (clientId: string): Promise<TaxDocument[]> => {
  await new Promise(resolve => setTimeout(resolve, SIMULATION_DELAY / 2));
  const allDocs = getStoredDocs();
  return allDocs.filter(doc => doc.clientId === clientId);
};

export const getAllDocuments = async (): Promise<TaxDocument[]> => {
  await new Promise(resolve => setTimeout(resolve, SIMULATION_DELAY / 2));
  return getStoredDocs();
};

export const updateDocumentStatus = async (docId: string, status: DocumentStatus): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, SIMULATION_DELAY / 4));
  const allDocs = getStoredDocs();
  const updatedDocs = allDocs.map(doc => 
    doc._id === docId ? { ...doc, status } : doc
  );
  saveStoredDocs(updatedDocs);
};