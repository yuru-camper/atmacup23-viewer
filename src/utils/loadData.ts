import Papa from 'papaparse';
import type { ImageData } from '../types';

export async function loadTrainData(): Promise<ImageData[]> {
  const response = await fetch('/data/train.csv');
  const csvText = await response.text();
  
  return new Promise((resolve, reject) => {
    Papa.parse<ImageData>(csvText, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        resolve(results.data.filter(row => row.latitude && row.longitude));
      },
      error: (error: Error) => {
        reject(error);
      }
    });
  });
}
