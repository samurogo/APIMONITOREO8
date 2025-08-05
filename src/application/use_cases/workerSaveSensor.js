const { parentPort, workerData } = require('worker_threads');
const mongoose = require('mongoose');
const { SensorDataModel } = require('../../infrastructure/database/sensorDataModel');

const saveData = async (data) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const savedData = await SensorDataModel.insertMany([data], { session });
    await session.commitTransaction();
    session.endSession();
    parentPort.postMessage(savedData[0]);
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    parentPort.postMessage({ error: error.message });
  }
};

saveData(workerData);
