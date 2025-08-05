import request from 'supertest';
import { app } from '../src/app';

describe('Prueba de concurrencia en API', () => {
  test('Enviar múltiples solicitudes simultáneas', async () => {
    const requests = [];

    for (let i = 0; i < 10; i++) {
      requests.push(
        request(app)
          .post('/sensor-data')
          .send({ heartRate: 80 + i, spo2: 95 })
      );
    }

    const responses = await Promise.all(requests);
    responses.forEach((res) => expect(res.status).toBe(201));
  });
});
