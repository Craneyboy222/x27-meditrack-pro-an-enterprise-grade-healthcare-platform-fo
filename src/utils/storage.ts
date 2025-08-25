import { S3 } from 'aws-sdk';

const s3 = new S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | string): Promise<void> => {
  try {
    await s3.putObject({ Bucket: bucketName, Key: key, Body: body }).promise();
  } catch (error) {
    console.error(`Failed to upload file to ${bucketName}/${key}:`, error);
  }
};

export const getFile = async (bucketName: string, key: string): Promise<Buffer | null> => {
  try {
    const data = await s3.getObject({ Bucket: bucketName, Key: key }).promise();
    return data.Body as Buffer;
  } catch (error) {
    console.error(`Failed to get file from ${bucketName}/${key}:`, error);
    return null;
  }
};