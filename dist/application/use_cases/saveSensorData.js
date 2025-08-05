"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveSensorData = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const sensorDataModel_1 = require("../../infrastructure/database/sensorDataModel");
const saveSensorData = async (data) => {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const savedData = await sensorDataModel_1.SensorDataModel.insertMany([data], { session });
        await session.commitTransaction();
        session.endSession();
        return savedData[0];
    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};
exports.saveSensorData = saveSensorData;
