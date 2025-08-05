import amqp from 'amqplib';
import { Worker } from 'worker_threads';

interface RabbitMQOptions {
  amqpUrl: string;
  queue: string;
}

export class RabbitMQ {
  private amqpUrl: string;
  private queue: string;
  private connection: amqp.Connection | null = null;
  private channel: amqp.Channel | null = null;

  constructor({ amqpUrl, queue }: RabbitMQOptions) {
    this.amqpUrl = amqpUrl;
    this.queue = queue;
  }

  async connect(): Promise<void> {
    this.connection = await amqp.connect(this.amqpUrl);
    this.channel = await this.connection.createChannel();
    await this.channel.prefetch(5); 
    await this.channel.assertQueue(this.queue, { durable: true });
  }

  async consume(): Promise<void> {
    if (!this.channel) {
      await this.connect();
    }
    console.log(`Esperando mensajes en la cola ${this.queue}...`);

    this.channel?.consume(
      this.queue,
      (message) => {
        if (message) {
          const data = message.content.toString();
          console.log('Mensaje recibido:', data);

  
          const worker = new Worker('./worker.js', {
            workerData: data,
          });

          worker.on('message', () => {
            console.log('Mensaje procesado correctamente.');
            this.channel?.ack(message);
          });

          worker.on('error', (err) => {
            console.error('Error en Worker:', err);
            this.channel?.nack(message, false, true); 
          });

          worker.on('exit', (code) => {
            if (code !== 0) {
              console.error(`Worker finalizó con código de salida: ${code}`);
            }
          });
        }
      },
      { noAck: false }
    );
  }

  async close(): Promise<void> {
    if (this.channel) await this.channel.close();
    if (this.connection) await this.connection.close();
  }
}
