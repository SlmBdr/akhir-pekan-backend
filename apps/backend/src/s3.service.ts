import { Injectable, Logger } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

@Injectable()
export class S3Service {
  private s3Client: S3Client | null = null;
  private bucketName: string;
  private readonly logger = new Logger(S3Service.name);

  constructor() {
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
    const region = process.env.AWS_REGION || 'us-east-1';
    this.bucketName = process.env.AWS_S3_BUCKET_NAME || '';

    this.logger.log(`S3 Check: AWS_ACCESS_KEY_ID=${!!accessKeyId}, AWS_SECRET_ACCESS_KEY=${!!secretAccessKey}, AWS_S3_BUCKET_NAME=${!!this.bucketName}`);

    if (accessKeyId && secretAccessKey && this.bucketName) {
      this.s3Client = new S3Client({
        credentials: {
          accessKeyId,
          secretAccessKey,
        },
        region,
      });
      this.logger.log('AWS S3 Client successfully initialized.');
      console.log('AWS S3 Client successfully initialized.')
    } else {
      this.logger.warn(`AWS S3 credentials or bucket name are missing in env. Missing: ${!accessKeyId ? 'AWS_ACCESS_KEY_ID ' : ''}${!secretAccessKey ? 'AWS_SECRET_ACCESS_KEY ' : ''}${!this.bucketName ? 'AWS_S3_BUCKET_NAME' : ''}`);
      console.log('AWS S3 credentials or bucket name are missing in env. S3 Service will operate in fallback mock mode.')
    }
  }

  async uploadFile(file: Express.Multer.File): Promise<string> {
    const fileName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    if (this.s3Client) {
      try {
        const region = process.env.AWS_REGION || 'us-east-1';
        const command = new PutObjectCommand({
          Bucket: this.bucketName,
          Key: fileName,
          Body: file.buffer,
          ContentType: file.mimetype,
        });

        await this.s3Client.send(command);

        // Return public S3 download URL
        return `https://${this.bucketName}.s3.${region}.amazonaws.com/${fileName}`;
      } catch (err) {
        this.logger.error('Error uploading file to S3:', err);
        throw new Error(`Failed to upload file to S3: ${err.message}`);
      }
    } else {
      this.logger.warn(`Mock upload success for file: ${file.originalname}. Returning mock URL.`);
      // Return a standard premium mock image url
      return `https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=80`;
    }
  }
}
