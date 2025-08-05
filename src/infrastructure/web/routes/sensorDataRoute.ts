import express from 'express';
import { saveSensorData } from '../../../application/use_cases/saveSensorData';

const router = express.Router();

router.post('/sensor-data', async (req, res) => {
  try {
    const { heartRate, spo2 } = req.body;

    const savePromise = saveSensorData({ heartRate, spo2, timestamp: new Date() });

    const result = await Promise.all([savePromise]); 
    res.status(201).json({ message: 'Sensor data saved successfully', data: result[0] });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Unexpected error' });
  }
});

export default router;
