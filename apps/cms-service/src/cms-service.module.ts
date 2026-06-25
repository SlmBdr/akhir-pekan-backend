import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CmsServiceController } from './cms-service.controller';
import { CmsServiceService } from './cms-service.service';
import { Menu, MenuSchema } from './schemas/menu.schema';
import { Page, PageSchema } from './schemas/page.schema';
import { Article, ArticleSchema } from './schemas/article.schema';
import { Submission, SubmissionSchema } from './schemas/submission.schema';
import { Footer, FooterSchema } from './schemas/footer.schema';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env configuration
dotenv.config({ path: path.join(__dirname, '../../../.env') });

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/teater_akhir_pekan'),
    MongooseModule.forFeature([
      { name: Menu.modelName, schema: MenuSchema },
      { name: Page.modelName, schema: PageSchema },
      { name: Article.modelName, schema: ArticleSchema },
      { name: Submission.modelName, schema: SubmissionSchema },
      { name: Footer.modelName, schema: FooterSchema },
    ]),
  ],
  controllers: [CmsServiceController],
  providers: [CmsServiceService],
})
export class CmsServiceModule {}
