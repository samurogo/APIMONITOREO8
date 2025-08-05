import { Worker } from 'worker_threads';

export const saveSensorData = (data: any): Promise<any> => {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./workerSaveSensor.js', {
      workerData: data,
    });

    worker.on('message', (result) => resolve(result)); 
    worker.on('error', (err) => reject(err));
  });
};
