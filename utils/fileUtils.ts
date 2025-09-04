
import type { FileInfo } from '../types';

export const fileToBase64 = (file: File): Promise<FileInfo> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      const url = URL.createObjectURL(file);
      resolve({ url, base64, mimeType: file.type });
    };
    reader.onerror = (error) => reject(error);
  });
};
