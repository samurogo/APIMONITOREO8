"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const saveSensorData_1 = require("../../../application/use_cases/saveSensorData");
const router = express_1.default.Router();
router.post('/sensor-data', async (req, res) => {
    try {
        const { heartRate, spo2 } = req.body;
        const savePromise = (0, saveSensorData_1.saveSensorData)({ heartRate, spo2, timestamp: new Date() });
        const result = await Promise.all([savePromise]);
        res.status(201).json({ message: 'Sensor data saved successfully', data: result[0] });
    }
    catch (error) {
        res.status(500).json({ error: error instanceof Error ? error.message : 'Unexpected error' });
    }
});
exports.default = router;
