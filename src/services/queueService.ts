import Bull from 'bull';

class QueueService {
  private jobQueue: Bull.Queue;

  constructor() {
    this.jobQueue = new Bull('job-queue');
    this.processJobs();
  }

  async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      console.error('Queue add error:', error);
    }
  }

  processJobs() {
    this.jobQueue.process(async job => {
      try {
        console.log('Processing job:', job.data);
        // Add job processing logic here
      } catch (error) {
        console.error('Job processing error:', error);
      }
    });
  }
}

export default new QueueService();