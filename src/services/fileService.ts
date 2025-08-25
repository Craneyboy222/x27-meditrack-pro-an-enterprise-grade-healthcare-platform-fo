import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

AWS.config.update({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
  region: 'your-region'
});

const s3 = new AWS.S3();

class FileService {
  upload = multer({
    storage: multerS3({
      s3,
      bucket: 'your-bucket-name',
      acl: 'public-read',
      metadata: (req, file, cb) => {
        cb(null, { fieldName: file.fieldname });
      },
      key: (req, file, cb) => {
        cb(null, `uploads/${Date.now().toString()}-${file.originalname}`);
      }
    })
  });

  async deleteFile(key: string) {
    try {
      await s3.deleteObject({ Bucket: 'your-bucket-name', Key: key }).promise();
      console.log('File deleted successfully');
    } catch (error) {
      console.error('File delete error:', error);
    }
  }
}

export default new FileService();