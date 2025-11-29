export enum DocumentStatus {
  UPLOADED = 'Uploaded',
  REVIEWING = 'Reviewing',
  PROCESSED = 'Processed',
}

export interface TaxDocument {
  _id: string;
  clientId: string;
  fileName: string;
  fileSize: number;
  blobUrl: string;
  uploadDate: string; // ISO Date string
  fileType: string;
  status: DocumentStatus;
}

export interface Client {
  id: string;
  name: string;
  email: string;
}