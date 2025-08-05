const { parentPort, workerData } = require('worker_threads');
const axios = require('axios');

const API_URL = 'http://localhost:5000';

const processMessage = async (data) => {
  try {
    const parsedData = JSON.parse(data);
    let transformedData;

    switch (parsedData.type) {
      case 'MAX30100':
        transformedData = {
          heartRate: parsedData.bpm,
          spo2: parsedData.spo2,
          timestamp: new Date(),
        };
        await axios.post(`${API_URL}/sensor-max30100`, transformedData);
        console.log('Datos MAX30100 enviados.');
        break;
      case 'GPS':
        transformedData = {
          latitude: parsedData.latitude,
          longitude: parsedData.longitude,
          altitude: parsedData.altitude || null,
          speed: parsedData.speed || null,
          timestamp: new Date(),
        };
        await axios.post(`${API_URL}/sensor-gps`, transformedData);
        console.log('Datos GPS enviados.');
        break;
      default:
        console.warn('Tipo de sensor no reconocido:', parsedData.type);
    }

    parentPort.postMessage('success'); 
  } catch (error) {
    console.error('Error al procesar el mensaje:', error);
    parentPort.postMessage('error');
  }
};

processMessage(workerData);
