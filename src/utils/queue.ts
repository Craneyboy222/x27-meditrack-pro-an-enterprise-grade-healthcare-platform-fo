import { Queue, Worker } from 'bullmq';

const queue = new Queue('taskQueue');

export const addToQueue = async (jobName: string, data: any): Promise<void> => {
  try {
    await queue.add(jobName, data);
  } catch (error) {
    console.error(`Failed to add job ${jobName} to queue:`, error);
  }
};

export const processQueue = (jobName: string, processor: (data: any) => Promise<void>): void => {
  const worker = new Worker('taskQueue', async job => {
    if (job.name === jobName) {
      await processor(job.data);
    }
  });

  worker.on('failed', (job, err) => {
    console.error(`Job ${job.id} failed:`, err);
  });
};